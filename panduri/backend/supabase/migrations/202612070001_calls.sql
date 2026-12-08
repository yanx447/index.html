-- Calls that are remembered, and rung on a closed app.
-- Until now a call lived only in call_signals (ring, offer, answer, ice, end, busy): nothing kept it once it ended,
-- and the callee was never told about it by the server, so a closed app could not ring. Here the server follows
-- the same signals and keeps one row per call (the call id the caller makes is its key, so a signal repeated by a
-- retry never makes a second row), writes the ring and the missed call as notifications (the push function sends
-- them to every device of the callee: Web Push, FCM, APNs and a VoIP push for CallKit), and stops the ring on the
-- callee's other devices once the call is answered or over.
-- Old app versions keep working: they send the same signals and their calls are kept too.

-- ===================================================================== the calls
create table if not exists public.calls (
  id text primary key check (id ~ '^[A-Za-z0-9-]{8,64}$'),
  conversation_id uuid not null references public.conversations on delete cascade,
  caller uuid not null references auth.users on delete cascade,
  callee uuid not null references auth.users on delete cascade,
  video boolean not null default false,
  status text not null default 'ringing' check (status in ('ringing', 'answered', 'ended', 'missed', 'declined', 'cancelled', 'busy', 'failed')),
  end_reason text check (char_length(end_reason) <= 24),
  ended_by uuid,
  created_at timestamptz not null default now(),
  answered_at timestamptz,
  connected_at timestamptz,          -- the media really flowed: the duration counts from here
  alive_at timestamptz,              -- the last sign of life from a connected call (every 30 s)
  ended_at timestamptz,
  duration_s integer not null default 0 check (duration_s between 0 and 864000),
  caller_hidden boolean not null default false,   -- each side can remove the call from its own history
  callee_hidden boolean not null default false
);
create index if not exists calls_conv on public.calls (conversation_id, created_at desc);
create index if not exists calls_caller on public.calls (caller, created_at desc);
create index if not exists calls_callee on public.calls (callee, created_at desc);
create index if not exists calls_open on public.calls (created_at) where status in ('ringing', 'answered');
alter table public.calls enable row level security;
revoke all on public.calls from anon;
revoke insert, update, delete on public.calls from authenticated;
grant select on public.calls to authenticated;
drop policy if exists "own calls" on public.calls;
create policy "own calls" on public.calls for select using ((caller = auth.uid() and not caller_hidden) or (callee = auth.uid() and not callee_hidden));

-- the one secret that lets the callee's lock screen decline without the app (sent only to the callee's devices)
create table if not exists public.call_tokens (
  call_id text primary key references public.calls on delete cascade,
  token text not null default replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '')
);
alter table public.call_tokens enable row level security;
revoke all on public.call_tokens from anon, authenticated;

-- the VoIP token of an iPhone (PushKit) is a device of its own kind
do $$ declare c text; begin
  for c in select conname from pg_constraint where conrelid = 'public.push_devices'::regclass and contype = 'c' and pg_get_constraintdef(oid) like '%kind%' loop
    execute 'alter table public.push_devices drop constraint ' || quote_ident(c);
  end loop;
end $$;
alter table public.push_devices add constraint push_devices_kind_check check (kind in ('web', 'fcm', 'apns', 'voip'));

-- more switches (calls, preview, do not disturb) than the old 400 characters allowed
do $$ declare c text; begin
  for c in select conname from pg_constraint where conrelid = 'public.notify_settings'::regclass and contype = 'c' and pg_get_constraintdef(oid) like '%kinds%' loop
    execute 'alter table public.notify_settings drop constraint ' || quote_ident(c);
  end loop;
end $$;
alter table public.notify_settings add constraint notify_settings_kinds_check check (jsonb_typeof(kinds) = 'object' and char_length(kinds::text) <= 2000);

-- a chat muted for a while: 15 min, 1 h, 8 h, 24 h (null: until switched back on)
alter table public.chat_preferences add column if not exists muted_until timestamptz;

create or replace function public.chat_notify_allowed(conv uuid, person uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists(select 1 from public.chat_preferences p where p.conversation_id = conv and p.user_id = person
    and ((p.muted and (p.muted_until is null or p.muted_until > now())) or not p.notifications or p.restricted));
$$;

create or replace function public.chat_mute(conv uuid, minutes integer default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare mine public.chat_preferences;
begin
  if auth.uid() is null or not public.chat_member(conv) then raise exception 'denied'; end if;
  if minutes is not null and minutes not in (0, 15, 60, 480, 1440) then raise exception 'invalid-duration'; end if;
  insert into public.chat_preferences(conversation_id, user_id) values (conv, auth.uid()) on conflict do nothing;
  update public.chat_preferences p set muted = coalesce(minutes, 1) <> 0,
    muted_until = case when minutes is null or minutes = 0 then null else now() + make_interval(mins => minutes) end
  where p.conversation_id = conv and p.user_id = auth.uid() returning * into mine;
  return to_jsonb(mine) - 'typing_at' - 'shared_read';
end $$;
revoke execute on function public.chat_mute(uuid, integer) from public, anon;
grant execute on function public.chat_mute(uuid, integer) to authenticated;

-- ===================================================================== telling the push function to stop a ring
create or replace function public.push_cancel(person uuid, call_ref text, why text) returns void
language plpgsql security definer set search_path = public as $$
declare url text; secret text;
begin
  if person is null or to_regnamespace('net') is null then return; end if;
  select value into url from public.server_config where key = 'push_url';
  secret := public.push_hook_secret();
  if url is null or secret is null then return; end if;
  execute 'select net.http_post(url := $1, body := $2, headers := $3, timeout_milliseconds := 15000)'
    using url, jsonb_build_object('cancel', jsonb_build_object('user', person, 'call', call_ref, 'why', why)),
      jsonb_build_object('Content-Type', 'application/json', 'x-push-secret', secret);
end $$;
revoke execute on function public.push_cancel(uuid, text, text) from public, anon, authenticated;

-- ===================================================================== how a call ends
/** by: who sent the signal; kind: 'end' or 'busy'; reason: what the new app says (decline, busy, timeout, failed, hangup) */
create or replace function public.call_finish(call_ref text, by uuid, kind text, reason text, at timestamptz) returns void
language plpgsql security definer set search_path = public as $$
declare c public.calls; st text; dur integer := 0; who text;
begin
  select * into c from public.calls x where x.id = call_ref for update;
  if not found then return; end if;
  -- final already; only a guessed end (the sweep's 'lost') gives way to the real one
  if not (c.status in ('ringing', 'answered') or (c.status in ('ended', 'failed') and c.end_reason = 'lost')) then return; end if;
  if c.answered_at is not null then
    st := case when reason = 'failed' then 'failed' else 'ended' end;
    dur := greatest(0, floor(extract(epoch from at - coalesce(c.connected_at, c.answered_at))))::int;
  elsif by = c.callee then
    st := case when kind = 'busy' and reason = 'busy' then 'busy' when kind = 'busy' or reason = 'decline' then 'declined' else 'failed' end;
  else
    st := case when reason = 'timeout' then 'missed' when reason = 'failed' then 'failed' else 'cancelled' end;
  end if;
  update public.calls x set status = st, end_reason = left(coalesce(reason, kind), 24), ended_by = by, ended_at = at, duration_s = least(dur, 864000)
    where x.id = call_ref;
  update public.notifications n set read_at = now() where n.user_id = c.callee and n.kind = 'call' and n.tag = 'call:' || c.id and n.read_at is null;
  if c.status = 'ringing' then
    if st in ('missed', 'cancelled', 'failed') then
      who := coalesce(public.display_of(c.caller), '');
      perform public.sima_notify(c.callee, 'call_missed', c.caller,
        jsonb_build_object('name', who, 'video', c.video, 'call', c.id, 'conv', c.conversation_id),
        'community:c:' || c.conversation_id || ':' || who, 'callm:' || c.conversation_id, true);
    end if;
    perform public.push_cancel(c.callee, c.id, st);
  end if;
end $$;
revoke execute on function public.call_finish(text, uuid, text, text, timestamptz) from public, anon, authenticated;

-- ===================================================================== following the signals
create or replace function public.call_track() returns trigger
language plpgsql security definer set search_path = public as $$
declare cid text := new.payload->>'call'; c public.calls; conv public.conversations; other uuid; who text; vid boolean; tk text; recent integer;
begin
  if cid is null or cid !~ '^[A-Za-z0-9-]{8,64}$' then return null; end if;
  if new.kind = 'ring' then
    select * into conv from public.conversations x where x.id = new.conversation_id;
    if not found or conv.group_name is not null or new.sender not in (conv.a, conv.b) then return null; end if;
    other := case when conv.a = new.sender then conv.b else conv.a end;
    if other is null then return null; end if;
    vid := coalesce((new.payload->>'video')::boolean, true);
    insert into public.calls (id, conversation_id, caller, callee, video, created_at)
      values (cid, conv.id, new.sender, other, vid, new.created_at) on conflict (id) do nothing;
    if not found then return null; end if;   -- the same ring again: one call, one notification
    insert into public.call_tokens (call_id) values (cid) returning token into tk;
    -- a flood of rings rings no more phones (the call is still kept)
    select count(*) into recent from public.calls x where x.caller = new.sender and x.created_at > now() - interval '10 minutes';
    if recent > 20 then return null; end if;
    who := coalesce(public.display_of(new.sender), '');
    perform public.sima_notify(other, 'call', new.sender,
      jsonb_build_object('name', who, 'video', vid, 'call', cid, 'conv', conv.id, 'tk', tk, 'at', floor(extract(epoch from now()))::bigint),
      'community:c:' || conv.id || ':' || who, 'call:' || cid);
    return null;
  end if;
  select * into c from public.calls x where x.id = cid and x.conversation_id = new.conversation_id;
  if not found or new.sender not in (c.caller, c.callee) then return null; end if;
  if new.kind = 'answer' and new.sender = c.callee and c.status = 'ringing' then
    update public.calls x set status = 'answered', answered_at = new.created_at where x.id = cid and x.status = 'ringing';
    update public.notifications n set read_at = now() where n.user_id = c.callee and n.kind = 'call' and n.tag = 'call:' || cid and n.read_at is null;
    perform public.push_cancel(c.callee, cid, 'answered');   -- the callee's other devices stop ringing
  elsif new.kind in ('end', 'busy') then
    perform public.call_finish(cid, new.sender, new.kind, nullif(new.payload->>'reason', ''), new.created_at);
  end if;
  return null;
end $$;
revoke execute on function public.call_track() from public, anon, authenticated;
drop trigger if exists call_signals_track on public.call_signals;
create trigger call_signals_track after insert on public.call_signals for each row execute function public.call_track();

-- ===================================================================== what the app reports itself
/** the media flows: from now on the call counts (either side; the first report wins) */
create or replace function public.call_connected(call_ref text) returns void
language plpgsql security definer set search_path = public as $$
declare c public.calls;
begin
  select * into c from public.calls x where x.id = call_ref and auth.uid() in (x.caller, x.callee) for update;
  if not found then raise exception 'denied'; end if;
  if c.status not in ('ringing', 'answered') then return; end if;
  update public.calls x set status = 'answered', answered_at = coalesce(x.answered_at, now()), connected_at = coalesce(x.connected_at, now()), alive_at = now()
    where x.id = call_ref;
  if c.status = 'ringing' then
    update public.notifications n set read_at = now() where n.user_id = c.callee and n.kind = 'call' and n.tag = 'call:' || c.id and n.read_at is null;
    perform public.push_cancel(c.callee, c.id, 'answered');
  end if;
end $$;
create or replace function public.call_alive(call_ref text) returns void
language sql security definer set search_path = public as $$
  update public.calls x set alive_at = now() where x.id = call_ref and auth.uid() in (x.caller, x.callee) and x.status = 'answered';
$$;
/** gone from my own history; the other side keeps theirs */
create or replace function public.call_hide(call_refs text[]) returns void
language sql security definer set search_path = public as $$
  update public.calls x set caller_hidden = caller_hidden or x.caller = auth.uid(), callee_hidden = callee_hidden or x.callee = auth.uid()
  where x.id = any (call_refs) and auth.uid() in (x.caller, x.callee);
$$;
/** the lock screen's Decline (iOS CallKit, Android's call notification, the browser's notification button): no session
    needed, the token proves it came to the callee's own device. The caller hears 'busy' through the usual signal. */
create or replace function public.call_decline(call_ref text, secret text) returns boolean
language plpgsql security definer set search_path = public as $$
declare c public.calls;
begin
  select x.* into c from public.calls x join public.call_tokens k on k.call_id = x.id where x.id = call_ref and k.token = secret and char_length(secret) >= 32;
  if not found then return false; end if;
  if c.status <> 'ringing' then return true; end if;
  insert into public.call_signals (conversation_id, sender, kind, payload) values (c.conversation_id, c.callee, 'busy', jsonb_build_object('call', c.id, 'reason', 'decline'));
  return true;
end $$;
revoke execute on function public.call_connected(text), public.call_alive(text), public.call_hide(text[]) from public, anon;
grant execute on function public.call_connected(text), public.call_alive(text), public.call_hide(text[]) to authenticated;
revoke execute on function public.call_decline(text, text) from public;
grant execute on function public.call_decline(text, text) to anon, authenticated;

/** the calls page: mine, newest first, with the other person's name and photo */
create or replace function public.my_calls(before timestamptz default null, lim integer default 50) returns table (
  id text, conversation_id uuid, other uuid, other_name text, other_nick text, other_avatar text, outgoing boolean, video boolean, status text,
  end_reason text, created_at timestamptz, answered_at timestamptz, connected_at timestamptz, ended_at timestamptz, duration_s integer)
language sql stable security definer set search_path = public as $$
  select x.id, x.conversation_id, o.id, coalesce(p.display_name, p.nickname), p.nickname, p.avatar_url, x.caller = auth.uid(), x.video, x.status,
    x.end_reason, x.created_at, x.answered_at, x.connected_at, x.ended_at, x.duration_s
  from public.calls x
  cross join lateral (select case when x.caller = auth.uid() then x.callee else x.caller end as id) o
  left join public.profiles p on p.id = o.id
  where auth.uid() is not null and ((x.caller = auth.uid() and not x.caller_hidden) or (x.callee = auth.uid() and not x.callee_hidden))
    and (before is null or x.created_at < before)
    and not public.blocked_between(auth.uid(), o.id)
  order by x.created_at desc limit least(greatest(coalesce(lim, 50), 1), 200);
$$;
revoke execute on function public.my_calls(timestamptz, integer) from public, anon;
grant execute on function public.my_calls(timestamptz, integer) to authenticated;

/** read-only from the app: whether a ring is still worth showing (a late push of an ended call never rings) */
create or replace function public.call_status(call_ref text) returns text
language sql stable security definer set search_path = public as $$
  select x.status from public.calls x where x.id = call_ref and auth.uid() in (x.caller, x.callee);
$$;
revoke execute on function public.call_status(text) from public, anon;
grant execute on function public.call_status(text) to authenticated;

-- ===================================================================== calls nobody ended
/** a ring nobody answered or ended (the caller's app was closed) is a missed call after 70 s; a connected call with
    no sign of life for 2 minutes is over at its last sign (old apps send no sign of life: their own end still
    corrects it, see call_finish). Also: chats muted for a while are unmuted when the while is over. */
create or replace function public.call_sweep() returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in select x.id, x.caller from public.calls x where x.status = 'ringing' and x.created_at < now() - interval '70 seconds' limit 200 loop
    perform public.call_finish(r.id, r.caller, 'end', 'timeout', now());
  end loop;
  for r in select x.id, x.caller, coalesce(x.alive_at, x.connected_at, x.answered_at) as last from public.calls x
    where x.status = 'answered' and coalesce(x.alive_at, x.connected_at, x.answered_at) < now() - interval '2 minutes' limit 200 loop
    perform public.call_finish(r.id, r.caller, 'end', 'lost', r.last);
  end loop;
  update public.chat_preferences p set muted = false, muted_until = null where p.muted and p.muted_until is not null and p.muted_until <= now();
end $$;
revoke execute on function public.call_sweep() from public, anon, authenticated;

do $$ begin
  if to_regnamespace('cron') is not null then
    perform cron.unschedule(jobid) from cron.job where jobname = 'calls-sweep';
    perform cron.schedule('calls-sweep', '* * * * *', 'select public.call_sweep()');
  end if;
end $$;

-- ===================================================================== the words on the lock screen
create or replace function public.call_text(kind text, p jsonb, lang text, out title text, out body text)
language plpgsql immutable as $$
declare en boolean := coalesce(lang, 'ka') <> 'ka'; n text := coalesce(nullif(p->>'name', ''), case when en then 'Someone' else 'ვიღაც' end);
  vid boolean := coalesce((p->>'video')::boolean, false);
begin
  title := n;
  if kind = 'call' then
    body := case when en then case when vid then 'Incoming video call…' else 'Incoming audio call…' end
      else case when vid then 'შემომავალი ვიდეოზარი…' else 'შემომავალი აუდიოზარი…' end end;
  else
    body := case when en then case when vid then 'Missed video call' else 'Missed audio call' end
      else case when vid then 'გამოტოვებული ვიდეოზარი' else 'გამოტოვებული აუდიოზარი' end end;
  end if;
end $$;

-- sima_notify writes the call kinds with their own words (the rest is unchanged)
create or replace function public.sima_notify(target uuid, kind text, actor uuid, params jsonb, go text, tag text, collapse boolean default false) returns bigint
language plpgsql security definer set search_path = public as $$
declare lg text; t record; prev public.notifications%rowtype; p jsonb := coalesce(params, '{}'::jsonb); nid bigint;
begin
  if target is null or (actor is not null and (actor = target or public.blocked_between(target, actor))) then return null; end if;
  select s.lang into lg from public.notify_settings s where s.user_id = target;
  if collapse and tag is not null then
    select * into prev from public.notifications x where x.user_id = target and x.tag = sima_notify.tag and x.read_at is null order by x.id desc limit 1;
    if found then
      if kind = 'post_reaction' and prev.actor is distinct from actor then p := p || jsonb_build_object('more', coalesce((prev.params->>'more')::int, 0) + 1); end if;
      if kind = 'call_missed' then p := p || jsonb_build_object('more', coalesce((prev.params->>'more')::int, 0) + 1); end if;
      delete from public.notifications x where x.id = prev.id;
    end if;
  end if;
  if kind in ('call', 'call_missed') then select * into t from public.call_text(kind, p, coalesce(lg, 'ka'));
  else select * into t from public.sima_text(kind, p, coalesce(lg, 'ka')); end if;
  insert into public.notifications (user_id, kind, actor, params, title, body, go, tag) values (target, kind, actor, p, t.title, t.body, go, tag) returning id into nid;
  return nid;
end $$;

/** one notification gone from my inbox (the rest stay) */
create or replace function public.notifications_delete(ids bigint[]) returns void
language sql security definer set search_path = public as $$
  delete from public.notifications n where n.user_id = auth.uid() and n.id = any (ids);
$$;
revoke execute on function public.notifications_delete(bigint[]) from public, anon;
grant execute on function public.notifications_delete(bigint[]) to authenticated;

-- the call rows reach an open chat at once
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'calls') then
    execute 'alter publication supabase_realtime add table public.calls';
  end if;
end $$;
revoke execute on function public.call_text(text, jsonb, text) from public, anon, authenticated;
