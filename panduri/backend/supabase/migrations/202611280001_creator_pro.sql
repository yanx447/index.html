-- PANDURI Creator Pro: an audit log of every change to the owner's lessons, and the published copy without the
-- DAW project. Needs 202611250001_song_lessons.sql (lesson_owner(), song_lessons, song_lesson_drafts) — run that first.
-- Additive and safe to run twice; it changes no row and no other table's rights.
--
-- Who may do what (unchanged): only the owner (public.lesson_owner(): the owner's user id AND is_owner()) reads drafts
-- and writes through the security-definer functions; nobody has insert/update/delete on any of these tables.
-- What this adds:
--   * public.creator_audit — one row per change, written by triggers on the server (a client cannot skip it or forge
--     it: the table grants no insert to anyone), plus the owner's own notes through creator_audit_log();
--   * public.song_lesson_public() also drops 'pro' — the whole Creator Pro project (tracks, mixer, AI suggestions)
--     stays in the private draft; learners get the lesson only.

create table if not exists public.creator_audit (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor uuid default auth.uid(),
  action text not null check (char_length(action) between 1 and 60),
  lesson_id text,
  detail jsonb not null default '{}'::jsonb check (pg_column_size(detail) < 16384)
);
create index if not exists creator_audit_lesson on public.creator_audit (lesson_id, id desc);
alter table public.creator_audit enable row level security;
revoke all on public.creator_audit from public, anon, authenticated;
grant select on public.creator_audit to authenticated;
drop policy if exists creator_audit_owner on public.creator_audit;
create policy creator_audit_owner on public.creator_audit for select to authenticated using (public.lesson_owner());

-- the owner's own notes from Creator Pro (save, export, analysis …); refused for anyone else
create or replace function public.creator_audit_log(p_action text, p_lesson text default null, p_detail jsonb default '{}'::jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.lesson_owner() then raise exception 'not-allowed' using errcode = '42501'; end if;
  insert into creator_audit (action, lesson_id, detail) values (left('app:' || coalesce(p_action, '?'), 60), p_lesson, coalesce(p_detail, '{}'::jsonb));
end $$;
revoke all on function public.creator_audit_log(text, text, jsonb) from public, anon;
grant execute on function public.creator_audit_log(text, text, jsonb) to authenticated;

-- every write to a lesson or a draft leaves a row, whoever's function made it (the row data itself is not copied:
-- the revision, the status and what changed are enough to follow it, and the versions table keeps the content)
create or replace function public.creator_audit_trigger() returns trigger language plpgsql security definer set search_path = public as $$
declare d jsonb;
begin
  if tg_table_name = 'song_lessons' then
    d := jsonb_build_object('published_rev', case when tg_op = 'DELETE' then old.published_rev else new.published_rev end,
      'published', case when tg_op = 'DELETE' then old.published is not null else new.published is not null end,
      'was_published', case when tg_op = 'INSERT' then null else old.published is not null end);
  else
    d := jsonb_build_object('rev', case when tg_op = 'DELETE' then old.rev else new.rev end,
      'status', case when tg_op = 'DELETE' then old.status else new.status end,
      'pro', case when tg_op = 'DELETE' then null else new.draft ? 'pro' end);
  end if;
  insert into creator_audit (action, lesson_id, detail) values (lower(tg_op) || ':' || tg_table_name, case when tg_op = 'DELETE' then old.id else new.id end, d);
  return null;
end $$;
revoke all on function public.creator_audit_trigger() from public, anon, authenticated;
drop trigger if exists creator_audit_lessons on public.song_lessons;
create trigger creator_audit_lessons after insert or update or delete on public.song_lessons for each row execute function public.creator_audit_trigger();
drop trigger if exists creator_audit_drafts on public.song_lesson_drafts;
create trigger creator_audit_drafts after insert or update or delete on public.song_lesson_drafts for each row execute function public.creator_audit_trigger();

-- the published copy: the lesson without the private parts — now also without the Creator Pro project
create or replace function public.song_lesson_public(d jsonb) returns jsonb language sql immutable as $$
  select (d - 'analysis' - 'review' - 'assets' - 'edited' - 'wip' - 'private' - 'pro');
$$;
