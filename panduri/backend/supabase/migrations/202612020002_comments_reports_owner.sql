-- Comments and reports belong to the owner (the owner's decision, 2026-12-02).
-- 1. A member deletes only their own comment; someone else's only the app's owner. Before, the video's author
--    could delete every comment under their video, and so could anyone with role 'admin'.
-- 2. Only the owner reads and resolves reports (remove, remove and ban, dismiss). The function bodies are the
--    live ones of 2026-12-02 with is_admin() replaced by is_owner().
-- 3. A new report tells the owner at once: Sima's notification (and its push), in the owner's language,
--    opening community:reports.
-- 0. Found broken on the way: since 202611090002_social.sql the comments' read policy called blocked_between(), which
--    that same migration revokes from signed-in members, so every read of feed_comments by a member — loading the
--    comments, the row a new comment returns, the row a delete matches — failed with „permission denied for function
--    blocked_between" (checked live 2026-12-02). can_see_post(author, 'public') is the same test (the author is me, or
--    neither of us blocked the other) and members may call it.
-- Safe to run again.

-- 0. comments can be read again
drop policy if exists "comments on visible posts" on public.feed_comments;
create policy "comments on visible posts" on public.feed_comments for select to authenticated
  using (public.post_visible(post_id) and public.can_see_post(author, 'public'));

-- 1. comments
drop policy if exists "own, post author or admin comments remove" on public.feed_comments;
drop policy if exists "own or owner comments remove" on public.feed_comments;
create policy "own or owner comments remove" on public.feed_comments for delete to authenticated
  using (author = (select auth.uid()) or (select public.is_owner()));

-- 2. reports: the owner only
drop policy if exists "admins read reports" on public.reports;
drop policy if exists "owner reads reports" on public.reports;
create policy "owner reads reports" on public.reports for select to authenticated using ((select public.is_owner()));

create or replace function public.admin_open_reports()
 returns table(id bigint, kind text, item_id text, excerpt text, reason text, created_at timestamp with time zone, reporter_name text, target uuid, target_name text, target_banned boolean)
 language plpgsql stable security definer set search_path to 'public'
as $function$
begin
  if not public.is_owner() then raise exception 'not-allowed'; end if;
  return query
    select r.id, r.kind, r.item_id, r.excerpt, r.reason, r.created_at, a.display_name, r.target_user, b.display_name, public.community_banned(r.target_user)
    from public.reports r
    left join public.profiles a on a.id = r.reporter
    left join public.profiles b on b.id = r.target_user
    where r.status = 'open' order by r.created_at asc limit 200;
end $function$;

create or replace function public.admin_resolve_report(report_id bigint, decision text)
 returns void
 language plpgsql security definer set search_path to 'public'
as $function$
declare r public.reports%rowtype;
begin
  if not public.is_owner() then raise exception 'not-allowed'; end if;
  if decision not in ('remove', 'ban', 'dismiss') then raise exception 'invalid-decision'; end if;
  select * into r from public.reports x where x.id = report_id and x.status = 'open' for update;
  if not found then raise exception 'not-found'; end if;
  if decision in ('remove', 'ban') then
    if r.kind = 'message' then delete from public.messages m where m.id = r.item_id::bigint;
    elsif r.kind = 'post' then delete from public.posts p where p.id = r.item_id::bigint;
    elsif r.kind = 'reply' then delete from public.replies y where y.id = r.item_id::bigint;
    elsif r.kind = 'feed' then delete from public.feed_posts p where p.id = r.item_id::bigint;
    elsif r.kind = 'comment' then delete from public.feed_comments k where k.id = r.item_id::bigint;
    end if;
  end if;
  if decision = 'ban' and r.target_user is not null then
    insert into public.community_bans (user_id, banned_by) values (r.target_user, auth.uid()) on conflict do nothing;
  end if;
  update public.reports x set status = case when decision = 'dismiss' then 'dismissed' else 'actioned' end, resolved_at = now(), resolved_by = auth.uid()
    where x.status = 'open' and x.kind = r.kind and x.item_id = r.item_id;
end $function$;

-- 3. a new report → the owner's notification
create or replace function public.report_notify_owner()
 returns trigger
 language plpgsql security definer set search_path to 'public'
as $function$
declare owner uuid := 'e6556e81-5688-4559-afd4-37d948b36adb';   -- the owner's account, as pinned in lesson_owner()
  en boolean; what text; why text;
begin
  if new.reporter = owner then return null; end if;
  begin
    select coalesce(s.lang, 'ka') <> 'ka' into en from public.notify_settings s where s.user_id = owner;
    en := coalesce(en, false);
    what := case new.kind
      when 'feed' then case when en then 'Video' else 'ვიდეო' end
      when 'comment' then case when en then 'Comment' else 'კომენტარი' end
      when 'message' then case when en then 'Message' else 'მესიჯი' end
      when 'user' then case when en then 'Account' else 'ანგარიში' end
      when 'reply' then case when en then 'Reply' else 'პასუხი' end
      else case when en then 'Post' else 'პოსტი' end end;
    why := case new.reason
      when 'abuse' then case when en then 'Insults or threats' else 'შეურაცხყოფა ან მუქარა' end
      when 'sexual' then case when en then 'Sexual or obscene content' else 'უხამსი შინაარსი' end
      when 'spam' then case when en then 'Spam or a scam' else 'სპამი ან თაღლითობა' end
      when 'danger' then case when en then 'Something dangerous' else 'საშიში ქცევა' end
      else case when en then 'Something else' else 'სხვა' end end;
    insert into public.notifications (user_id, kind, actor, params, title, body, go, tag)
    values (owner, 'report', new.reporter, jsonb_build_object('k', new.kind, 'r', new.reason),
      case when en then 'Sima · A new report' else 'სიმა · ახალი საჩივარი' end,
      case when en then 'Reported: ' || what || ' — ' || why || '. Take a look and decide.' else 'გაასაჩივრეს: ' || what || ' — ' || why || '. ნახე და გადაწყვიტე.' end,
      'community:reports', 'report:' || new.kind || ':' || new.item_id);
  exception when others then null;   -- a notification that fails never stops the report itself
  end;
  return null;
end $function$;
revoke all on function public.report_notify_owner() from public, anon, authenticated;

drop trigger if exists reports_notify_owner on public.reports;
create trigger reports_notify_owner after insert on public.reports for each row execute function public.report_notify_owner();
