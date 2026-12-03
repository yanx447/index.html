-- Leaderboards, records, XP, streaks, medals and friend challenges (2026-12-03). Safe to run more than once.
--
-- The server is the one place XP, levels, records and streaks are counted:
--   * a game round is a session the server opened (game_start) and closes once (game_finish): the server's clock, the chart's
--     size and the possible score bound what a round may claim; a second submission of the same session returns the first answer;
--   * XP outside the games (a lesson stage, theory, a practice session) comes through xp_claim: fixed amounts, each once, with
--     daily caps; the client's number is never written as it is;
--   * the day of a streak is the member's own date on the server's clock, in their time zone (changed at most once a day);
--   * profiles.xp / profiles.level are written only by these functions (a trigger keeps what older apps send away from them).
-- Nothing a member already had is lost: their XP, game records, practice days and lesson stages come over once from the
-- progress backup (see the end of this file).
-- What the server cannot know: whether the notes were really played on a fanduri. The microphone is analysed on the device
-- (CLAUDE.md), so a modified client can still invent a plausible round. The limits below keep such a round inside what a
-- person could play; rounds outside them are kept as 'rejected' for the owner to see.

-- ===================================================================== tables
create table if not exists public.user_stats (
  user_id uuid primary key references auth.users on delete cascade,
  xp bigint not null default 0 check (xp >= 0),
  level integer not null default 0,
  games_played integer not null default 0,     -- finished official rounds
  games_completed integer not null default 0,  -- rounds with at least one star
  stages integer not null default 0,           -- different game levels cleared with a star
  stars integer not null default 0,            -- the best stars of every game · level · difficulty, added up
  best_combo integer not null default 0,
  best_acc numeric(5,4) not null default 0,    -- the best accuracy of a round with at least 20 notes
  records integer not null default 0,          -- times a round beat the member's own earlier best
  lessons integer not null default 0,          -- different lessons with a passed stage
  cur_streak integer not null default 0,
  best_streak integer not null default 0,
  last_day date,
  tz text not null default 'Asia/Tbilisi' check (char_length(tz) <= 64),
  tz_at timestamptz,
  public boolean not null default true,        -- false: only friends see this member's records and place
  featured text[] not null default '{}'::text[] check (cardinality(featured) <= 3),
  xp_at timestamptz not null default now(),    -- when the XP last grew: of two equal scores the earlier one ranks first
  updated_at timestamptz not null default now()
);
create index if not exists user_stats_xp on public.user_stats (xp desc, xp_at);
alter table public.user_stats enable row level security;
drop policy if exists "own stats" on public.user_stats;
create policy "own stats" on public.user_stats for select using (user_id = auth.uid());

create table if not exists public.game_sessions (
  id uuid primary key,                         -- the server's id; for a round played offline, the device's own (once)
  user_id uuid not null references auth.users on delete cascade,
  game text not null check (game in ('rush', 'rhythm', 'memory', 'hunt', 'chord', 'song', 'band')),
  level text not null check (char_length(level) between 1 and 80),
  diff text not null check (char_length(diff) between 1 and 20),
  seed bigint,
  challenge_id bigint,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  offline boolean not null default false,
  played_at timestamptz,
  status text not null default 'open' check (status in ('open', 'done', 'rejected')),
  reason text,
  dur_s integer, score integer, acc numeric(5,4), stars smallint, max_combo integer, hits integer, total integer, mistakes integer,
  xp integer not null default 0,
  day date,
  result jsonb
);
create index if not exists game_sessions_user on public.game_sessions (user_id, started_at desc);
create index if not exists game_sessions_done on public.game_sessions (finished_at) where status = 'done';
create index if not exists game_sessions_key on public.game_sessions (game, level, diff, finished_at) where status = 'done';
alter table public.game_sessions enable row level security;
drop policy if exists "own sessions" on public.game_sessions;
create policy "own sessions" on public.game_sessions for select using (user_id = auth.uid());

create table if not exists public.game_records (
  user_id uuid not null references auth.users on delete cascade,
  game text not null, level text not null, diff text not null,
  best_score integer not null default 0,
  best_combo integer not null default 0,
  best_acc numeric(5,4) not null default 0,
  stars smallint not null default 0,
  best_time numeric,                           -- Fret Hunter: the fastest average find, in seconds (lower is better)
  attempts integer not null default 0,
  last_score integer,
  last_at timestamptz,
  best_at timestamptz,
  first_star_at timestamptz,
  legacy boolean not null default false,
  primary key (user_id, game, level, diff)
);
create index if not exists game_records_board on public.game_records (game, level, diff, best_score desc, best_at);
alter table public.game_records enable row level security;
drop policy if exists "own records" on public.game_records;
create policy "own records" on public.game_records for select using (user_id = auth.uid());

create table if not exists public.xp_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  amount integer not null check (amount >= 0),
  source text not null,
  ref text not null,
  day date,
  created_at timestamptz not null default now(),
  unique (user_id, source, ref)
);
create index if not exists xp_events_time on public.xp_events (created_at);
create index if not exists xp_events_user on public.xp_events (user_id, created_at desc);
alter table public.xp_events enable row level security;
drop policy if exists "own xp" on public.xp_events;
create policy "own xp" on public.xp_events for select using (user_id = auth.uid());

create table if not exists public.activity_days (
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  at timestamptz not null default now(),
  primary key (user_id, day)
);
alter table public.activity_days enable row level security;
drop policy if exists "own days" on public.activity_days;
create policy "own days" on public.activity_days for select using (user_id = auth.uid());

create table if not exists public.achievements (
  id text primary key,
  rarity text not null check (rarity in ('common', 'rare', 'epic', 'legendary')),
  metric text not null,
  goal integer not null,
  sort integer not null
);
alter table public.achievements enable row level security;
drop policy if exists "catalogue" on public.achievements;
create policy "catalogue" on public.achievements for select using (true);

create table if not exists public.user_achievements (
  user_id uuid not null references auth.users on delete cascade,
  ach_id text not null references public.achievements on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (user_id, ach_id)
);
create index if not exists user_achievements_time on public.user_achievements (earned_at desc);
alter table public.user_achievements enable row level security;
drop policy if exists "own medals" on public.user_achievements;
create policy "own medals" on public.user_achievements for select using (user_id = auth.uid());

-- the closed weeks and months (their champions) and the start of each day (a place's change); never deleted
create table if not exists public.leaderboard_snapshots (
  kind text not null check (kind in ('day', 'week', 'month')),
  period_start date not null,
  cat text not null,
  user_id uuid not null references auth.users on delete cascade,
  rank integer not null,
  value numeric not null,
  primary key (kind, period_start, cat, user_id)
);
create index if not exists leaderboard_snapshots_rank on public.leaderboard_snapshots (kind, cat, period_start desc, rank);
alter table public.leaderboard_snapshots enable row level security;

create table if not exists public.game_challenges (
  id bigint generated always as identity primary key,
  from_user uuid not null references auth.users on delete cascade,
  to_user uuid not null references auth.users on delete cascade,
  game text not null check (game in ('rush', 'rhythm', 'memory', 'hunt')),
  level text not null, diff text not null, seed bigint not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'done', 'expired')),
  from_session uuid, to_session uuid,
  from_score integer, to_score integer, from_acc numeric(5,4), to_acc numeric(5,4),
  winner uuid,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  done_at timestamptz,
  check (from_user <> to_user)
);
create index if not exists game_challenges_to on public.game_challenges (to_user, created_at desc);
create index if not exists game_challenges_from on public.game_challenges (from_user, created_at desc);
alter table public.game_challenges enable row level security;
drop policy if exists "my challenges" on public.game_challenges;
create policy "my challenges" on public.game_challenges for select using (auth.uid() in (from_user, to_user));

revoke insert, update, delete on public.user_stats, public.game_sessions, public.game_records, public.xp_events, public.activity_days,
  public.achievements, public.user_achievements, public.leaderboard_snapshots, public.game_challenges from anon, authenticated;
revoke select on public.leaderboard_snapshots from anon, authenticated;

-- the medals: what each one asks for (the app holds their names, descriptions and drawings)
insert into public.achievements (id, rarity, metric, goal, sort) values
  ('first_game', 'common', 'games', 1, 10), ('first_record', 'common', 'records', 1, 20), ('first_lesson', 'common', 'lessons', 1, 30),
  ('games_10', 'common', 'games', 10, 40), ('games_100', 'rare', 'games', 100, 50),
  ('streak_7', 'rare', 'streak', 7, 60), ('streak_30', 'epic', 'streak', 30, 70), ('streak_100', 'legendary', 'streak', 100, 80),
  ('acc_100', 'epic', 'acc', 100, 90), ('combo_50', 'rare', 'combo', 50, 100), ('combo_100', 'epic', 'combo', 100, 110),
  ('rhythm_master', 'legendary', 'rhythms', 4, 120), ('acharuli_master', 'epic', 'rhythm:acharuli', 3, 130), ('khorumi_master', 'epic', 'rhythm:khorumi', 3, 140),
  ('mtiuluri_master', 'epic', 'rhythm:mtiuluri', 3, 150), ('kazbeguri_master', 'epic', 'rhythm:kazbeguri', 3, 160),
  ('week_champ', 'epic', 'week_champ', 1, 170), ('month_champ', 'legendary', 'month_champ', 1, 180),
  ('top_10', 'epic', 'top', 10, 190), ('top_1', 'legendary', 'top', 1, 200),
  ('level_5', 'common', 'level', 5, 210), ('level_10', 'rare', 'level', 10, 220), ('level_20', 'epic', 'level', 20, 230), ('stars_50', 'rare', 'stars', 50, 240)
on conflict (id) do update set rarity = excluded.rarity, metric = excluded.metric, goal = excluded.goal, sort = excluded.sort;

-- ===================================================================== helpers (not API endpoints)
/** the level of an XP total — the app's own curve (premium.js): level L starts at 100·L + 20·L·(L−1) XP */
create or replace function public.lb_level(x bigint) returns integer
language plpgsql immutable set search_path = public as $$
declare l integer;
begin
  if coalesce(x, 0) <= 0 then return 0; end if;
  l := floor((-80 + sqrt(6400 + 80 * x::numeric)) / 40)::integer;
  while 100 * (l + 1) + 20 * (l + 1) * l <= x loop l := l + 1; end loop;
  while l > 0 and 100 * l + 20 * l * (l - 1) > x loop l := l - 1; end loop;
  return l;
end $$;

create or replace function public.lb_ensure(u uuid) returns void
language sql security definer set search_path = public as $$
  insert into public.user_stats (user_id, tz) values (u, coalesce((select s.tz from public.notify_settings s where s.user_id = u), 'Asia/Tbilisi'))
  on conflict (user_id) do nothing;
$$;

/** the member's own date now, on the server's clock */
create or replace function public.lb_today(u uuid) returns date
language plpgsql stable security definer set search_path = public as $$
declare z text;
begin
  select s.tz into z from public.user_stats s where s.user_id = u;
  begin return (now() at time zone coalesce(z, 'Asia/Tbilisi'))::date; exception when others then return (now() at time zone 'Asia/Tbilisi')::date; end;
end $$;

/** the boards' own calendar: Tbilisi time, weeks from Monday */
create or replace function public.lb_from(period text) returns timestamptz
language sql stable set search_path = public as $$
  select case period
    when 'day' then date_trunc('day', now() at time zone 'Asia/Tbilisi') at time zone 'Asia/Tbilisi'
    when 'week' then date_trunc('week', now() at time zone 'Asia/Tbilisi') at time zone 'Asia/Tbilisi'
    when 'month' then date_trunc('month', now() at time zone 'Asia/Tbilisi') at time zone 'Asia/Tbilisi'
    else '-infinity'::timestamptz end;
$$;

/** a notification about the games, when the member wants it (each kind has its own switch); one unread per tag */
create or replace function public.lb_notify(target uuid, kind text, actor uuid, p jsonb, go text, tag text) returns void
language plpgsql security definer set search_path = public as $$
declare st public.notify_settings%rowtype; en boolean; ttl text; bod text; n text := coalesce(nullif(p->>'name', ''), '');
begin
  if target is null or (actor is not null and (actor = target or public.blocked_between(target, actor))) then return; end if;
  select * into st from public.notify_settings s where s.user_id = target;
  -- each kind has its own switch in Settings (a challenge's result follows the challenges' switch)
  if found and coalesce(st.kinds->>(case when kind = 'lb_challenge_done' then 'lb_challenge' else kind end), 'true') = 'false' then return; end if;
  en := coalesce(st.lang, 'ka') <> 'ka';
  case kind
    when 'lb_level' then ttl := case when en then 'Sima · Level ' || (p->>'n') else 'სიმა · დონე ' || (p->>'n') end;
      bod := case when en then 'You reached level ' || (p->>'n') || '. Keep playing!' else 'მიაღწიე ' || (p->>'n') || ' დონეს. ასე გააგრძელე!' end;
    when 'lb_ach' then ttl := case when en then 'Sima · New medal' else 'სიმა · ახალი მედალი' end;
      bod := case when en then 'You earned a new medal. Open your records to see it.' else 'ახალი მედალი მოიპოვე. ნახე შენს რეკორდებში.' end;
    when 'lb_passed' then ttl := case when en then 'Sima · Your record was beaten' else 'სიმა · შენი რეკორდი გაუმჯობესდა' end;
      bod := case when en then n || ' beat your score (' || (p->>'s') || '). Win it back!' else n || '-მ შენი შედეგი გადაასწრო (' || (p->>'s') || '). დაიბრუნე!' end;
    when 'lb_challenge' then ttl := case when en then 'Sima · A challenge' else 'სიმა · გამოწვევა' end;
      bod := case when en then n || ' challenges you to a game.' else n || ' თამაშში გიწვევს.' end;
    when 'lb_challenge_done' then ttl := case when en then 'Sima · Challenge result' else 'სიმა · გამოწვევის შედეგი' end;
      bod := case when en then 'The result of your challenge with ' || n || ' is ready.' else n || '-თან გამოწვევის შედეგი მზადაა.' end;
    when 'lb_champion' then ttl := case when en then 'Sima · Champion' else 'სიმა · ჩემპიონი' end;
      bod := case when p->>'k' = 'month' then case when en then 'You were the best player of the month!' else 'თვის საუკეთესო მოთამაშე გახდი!' end
        else case when en then 'You were the best player of the week!' else 'კვირის საუკეთესო მოთამაშე გახდი!' end end;
    when 'lb_rank' then ttl := case when en then 'Sima · New place' else 'სიმა · ახალი ადგილი' end;
      bod := case when en then 'You are #' || (p->>'n') || ' in the overall ranking now.' else 'საერთო რეიტინგში ახლა #' || (p->>'n') || ' ხარ.' end;
    else return;
  end case;
  if tag is not null then delete from public.notifications x where x.user_id = target and x.tag = lb_notify.tag and x.read_at is null; end if;
  insert into public.notifications (user_id, kind, actor, params, title, body, go, tag) values (target, kind, actor, coalesce(p, '{}'::jsonb), ttl, left(bod, 300), go, tag);
end $$;

/** XP, once per (source, ref). Returns true when it was new. Keeps profiles.xp/level in step and tells a new level. */
create or replace function public.lb_award_xp(u uuid, p_amount integer, p_src text, p_ref text, p_day date) returns boolean
language plpgsql security definer set search_path = public as $$
declare before_l integer; after_l integer; total bigint;
begin
  p_amount := greatest(0, coalesce(p_amount, 0));
  insert into public.xp_events (user_id, amount, source, ref, day) values (u, p_amount, p_src, p_ref, p_day) on conflict (user_id, source, ref) do nothing;
  if not found then return false; end if;
  if p_amount = 0 then return true; end if;
  select s.level into before_l from public.user_stats s where s.user_id = u for update;
  update public.user_stats s set xp = s.xp + p_amount, level = public.lb_level(s.xp + p_amount), xp_at = now(), updated_at = now() where s.user_id = u returning s.xp, s.level into total, after_l;
  perform set_config('pd.xp_write', '1', true);
  update public.profiles p set xp = least(total, 2147483647)::integer, level = after_l where p.id = u;
  perform set_config('pd.xp_write', '', true);
  if after_l > coalesce(before_l, 0) then perform public.lb_notify(u, 'lb_level', null, jsonb_build_object('n', after_l), 'records', 'lb_level'); end if;
  return true;
end $$;

/** profiles.xp and .level belong to the server now; older apps still send them with last_seen — those two are kept as they were */
create or replace function public.profiles_xp_guard() returns trigger
language plpgsql set search_path = public as $$
begin
  if coalesce(current_setting('pd.xp_write', true), '') <> '1' and auth.uid() is not null then new.xp := old.xp; new.level := old.level; end if;
  return new;
end $$;
drop trigger if exists profiles_xp_guard on public.profiles;
create trigger profiles_xp_guard before update on public.profiles for each row execute function public.profiles_xp_guard();

/** a day with real practice: the streak is the run of days that ends on the newest one */
create or replace function public.lb_touch_day(u uuid, d date) returns void
language plpgsql security definer set search_path = public as $$
declare last date; run integer; best integer;
begin
  if d is null then return; end if;
  insert into public.activity_days (user_id, day) values (u, d) on conflict do nothing;
  if not found then return; end if;
  with t as (select x.day, x.day - (row_number() over (order by x.day))::integer as grp from public.activity_days x where x.user_id = u),
  isl as (select t.grp, count(*)::integer as n, max(t.day) as e from t group by t.grp)
  select (select i.n from isl i order by i.e desc limit 1), (select max(i.n) from isl i), (select max(i.e) from isl i) into run, best, last;
  update public.user_stats s set cur_streak = run, best_streak = greatest(s.best_streak, best), last_day = last, updated_at = now() where s.user_id = u;
  -- Sima's reminders read these: the server's own count now, not the device's
  update public.notify_settings n set streak = least(run, 10000), last_practice = greatest(n.last_practice, now()) where n.user_id = u;
end $$;

/** the streak as it stands today: a run that ended before yesterday is over */
create or replace function public.lb_cur_streak(s public.user_stats) returns integer
language plpgsql stable set search_path = public as $$
declare today date;
begin
  begin today := (now() at time zone s.tz)::date; exception when others then today := (now() at time zone 'Asia/Tbilisi')::date; end;
  return case when s.last_day is not null and s.last_day >= today - 1 then s.cur_streak else 0 end;
end $$;

/** how far a member is with one medal: (value, goal) */
create or replace function public.lb_ach_value(u uuid, metric text) returns integer
language plpgsql stable security definer set search_path = public as $$
declare s public.user_stats%rowtype; v integer;
begin
  select * into s from public.user_stats x where x.user_id = u;
  if not found then return 0; end if;
  case
    when metric = 'games' then return s.games_played;
    when metric = 'records' then return s.records;
    when metric = 'lessons' then return s.lessons;
    when metric = 'streak' then return s.best_streak;
    when metric = 'acc' then return floor(s.best_acc * 100)::integer;
    when metric = 'combo' then return s.best_combo;
    when metric = 'level' then return s.level;
    when metric = 'stars' then return s.stars;
    when metric = 'rhythms' then
      select count(distinct r.level) into v from public.game_records r where r.user_id = u and r.game = 'rhythm' and r.stars >= 3 and r.level in ('acharuli', 'khorumi', 'mtiuluri', 'kazbeguri');
      return v;
    when metric like 'rhythm:%' then
      select coalesce(max(r.stars), 0) into v from public.game_records r where r.user_id = u and r.game = 'rhythm' and r.level = split_part(metric, ':', 2);
      return v;
    when metric in ('week_champ', 'month_champ') then
      return case when exists (select 1 from public.user_achievements a where a.user_id = u and a.ach_id = metric) then 1 else 0 end;
    when metric = 'top' then
      select coalesce(min(x.rank), 0) into v from public.leaderboard_snapshots x where x.user_id = u and x.kind = 'day' and x.cat = 'overall';
      return v;
    else return 0;
  end case;
end $$;

/** the medals a member has newly earned: each is a fact about their stats. A medal brings XP too (10 · 25 · 50 · 100). */
create or replace function public.lb_check_achievements(u uuid) returns text[]
language plpgsql security definer set search_path = public as $$
declare a record; v integer; got text[] := '{}'; ok boolean; d date := public.lb_today(u);
begin
  for a in select * from public.achievements c where not exists (select 1 from public.user_achievements x where x.user_id = u and x.ach_id = c.id) order by c.sort loop
    if a.metric in ('week_champ', 'month_champ') then continue; end if;   -- given when a period closes
    v := public.lb_ach_value(u, a.metric);
    ok := case when a.metric = 'top' then v > 0 and v <= a.goal else v >= a.goal end;
    if ok then
      insert into public.user_achievements (user_id, ach_id) values (u, a.id) on conflict do nothing;
      if found then
        got := got || a.id;
        perform public.lb_award_xp(u, case a.rarity when 'common' then 10 when 'rare' then 25 when 'epic' then 50 else 100 end, 'achievement', a.id, d);
      end if;
    end if;
  end loop;
  if cardinality(got) > 0 then perform public.lb_notify(u, 'lb_ach', null, jsonb_build_object('ids', to_jsonb(got)), 'records:medals', 'lb_ach'); end if;
  return got;
end $$;

/** who may see whose records: oneself, friends, and anyone public — never across a block or a community ban */
create or replace function public.lb_visible(viewer uuid, target uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select viewer = target or (
    not public.blocked_between(viewer, target) and not public.community_banned(target) and (
      coalesce((select s.public from public.user_stats s where s.user_id = target), true)
      or exists (select 1 from public.friendships f where f.status = 'accepted' and ((f.a = viewer and f.b = target) or (f.b = viewer and f.a = target)))));
$$;

create or replace function public.lb_friends(u uuid) returns setof uuid
language sql stable security definer set search_path = public as $$
  select u union select case when f.a = u then f.b else f.a end from public.friendships f where f.status = 'accepted' and u in (f.a, f.b);
$$;

/** once per member, on the first visit of the new app: XP the older app earned after this migration ran (it reached only the
    progress backup) comes over too — at most 500 + 60 a day since then, so an edited backup cannot buy a place */
create or replace function public.lb_adopt_legacy(u uuid) returns void
language plpgsql security definer set search_path = public as $$
declare px numeric; have bigint; since timestamptz; cap integer; add integer;
begin
  if exists (select 1 from public.xp_events e where e.user_id = u and e.source = 'legacy' and e.ref = 'after-update') then return; end if;
  select case when jsonb_typeof(g.data->'xp') = 'number' then (g.data->>'xp')::numeric end into px from public.progress g where g.user_id = u;
  select s.xp into have from public.user_stats s where s.user_id = u;
  begin select c.value::timestamptz into since from public.server_config c where c.key = 'lb_legacy_done'; exception when others then since := now(); end;
  cap := 500 + 60 * greatest(0, extract(day from now() - coalesce(since, now())))::integer;
  add := least(greatest(0, coalesce(px, 0) - coalesce(have, 0)), cap)::integer;
  perform public.lb_award_xp(u, add, 'legacy', 'after-update', public.lb_today(u));
end $$;

-- ===================================================================== a game round
/** opens a round on the server's clock. The id is what game_finish closes. */
create or replace function public.game_start(p_game text, p_level text, p_diff text, p_seed bigint default null, p_challenge bigint default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); sid uuid := gen_random_uuid(); c public.game_challenges%rowtype;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  if (select count(*) from public.game_sessions s where s.user_id = u and s.started_at > now() - interval '1 hour') >= 90 then raise exception 'slow-down'; end if;
  if p_challenge is not null then
    select * into c from public.game_challenges x where x.id = p_challenge and u in (x.from_user, x.to_user);
    if not found or c.status not in ('pending', 'accepted') or c.expires_at < now() then raise exception 'challenge-closed'; end if;
    p_game := c.game; p_level := c.level; p_diff := c.diff; p_seed := c.seed;   -- the same task for both players
  end if;
  perform public.lb_ensure(u);
  insert into public.game_sessions (id, user_id, game, level, diff, seed, challenge_id) values (sid, u, p_game, left(p_level, 80), left(p_diff, 20), p_seed, p_challenge);
  return sid;
end $$;

/** closes a round: checks it, keeps the record, counts XP, the streak and the medals, and answers with what changed.
    r: { g, l, d, score, acc, stars, maxCombo, hits, total, mistakes, dur, lowHeard, daily, avgFind, played_at (offline, ms) } */
create or replace function public.game_finish(p_id uuid, r jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  u uuid := auth.uid(); s public.game_sessions%rowtype; o public.game_records%rowtype; had boolean; st public.user_stats%rowtype;
  off boolean := false; played timestamptz; d date; today date;
  v_score integer; v_acc numeric; v_stars integer; v_combo integer; v_hits integer; v_total integer; v_miss integer; v_dur integer; v_low boolean; v_find numeric;
  elapsed numeric; bad text; dur_eff integer; bonus integer := 0; v_xp integer := 0; xp_daily integer := 0; improved boolean := false; first_play boolean;
  rank_before integer; rank_after integer; lvl_before integer; got text[]; res jsonb; f record; c public.game_challenges%rowtype; key text;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  perform public.lb_ensure(u);
  select * into s from public.game_sessions x where x.id = p_id for update;
  if found then
    if s.user_id <> u then raise exception 'not-allowed' using errcode = '42501'; end if;
    if s.status <> 'open' then return coalesce(s.result, '{}'::jsonb) || jsonb_build_object('replay', true); end if;   -- sent twice: the first answer
  else
    -- a round played without a connection: the device's own id, played within the last two weeks, at most 40 a day
    off := true;
    played := to_timestamp(nullif(r->>'played_at', '')::numeric / 1000.0);
    if played is null or played > now() + interval '2 minutes' or played < now() - interval '14 days' then raise exception 'stale-round'; end if;
    if (select count(*) from public.game_sessions x where x.user_id = u and x.offline and x.finished_at > now() - interval '1 day') >= 40 then raise exception 'slow-down'; end if;
    insert into public.game_sessions (id, user_id, game, level, diff, seed, started_at, offline, played_at)
      values (p_id, u, r->>'g', left(r->>'l', 80), left(r->>'d', 20), nullif(r->>'seed', '')::bigint, now(), true, played)
      returning * into s;
  end if;
  if (r->>'g') is distinct from s.game or (r->>'l') is distinct from s.level or (r->>'d') is distinct from s.diff then bad := 'task-mismatch'; end if;

  begin
    v_score := coalesce((r->>'score')::numeric, 0)::integer; v_acc := (r->>'acc')::numeric; v_stars := coalesce((r->>'stars')::integer, 0);
    v_combo := coalesce((r->>'maxCombo')::integer, 0); v_hits := coalesce((r->>'hits')::integer, 0); v_total := coalesce((r->>'total')::integer, 0);
    v_miss := coalesce((r->>'mistakes')::integer, 0); v_dur := coalesce((r->>'dur')::numeric, 0)::integer; v_low := coalesce((r->>'lowHeard')::boolean, false);
    v_find := (r->>'avgFind')::numeric;
  exception when others then bad := coalesce(bad, 'malformed');
  end;
  -- what a person can play: the chart's size bounds the notes, the combo and the score (≤ 700 a note: 170 points × 4)
  if bad is null then
    if v_total not between 0 and 2000 or v_hits not between 0 and greatest(v_total * 3, 0) or v_combo not between 0 and greatest(v_total, v_hits)
       or v_score not between 0 and v_total * 700 + 2000 or v_miss < 0 or v_stars not between 0 and 3 or v_dur not between 1 and 3600
       or (v_acc is not null and v_acc not between 0 and 1) then bad := 'out-of-range';
    elsif v_hits > v_dur * 8 then bad := 'too-many-notes';
    elsif not off then
      elapsed := extract(epoch from now() - s.started_at);
      if v_dur > elapsed + 20 then bad := 'longer-than-clock'; end if;   -- claims more playing time than passed on the server
    end if;
  end if;
  if bad is null and s.challenge_id is not null then
    select * into c from public.game_challenges x where x.id = s.challenge_id for update;
    if not found or c.seed is distinct from s.seed then bad := 'challenge-mismatch'; end if;
  end if;
  if bad is not null then
    res := jsonb_build_object('ok', false, 'reason', bad);
    update public.game_sessions x set status = 'rejected', reason = bad, finished_at = now(), result = res where x.id = s.id;
    return res;
  end if;

  -- stars follow accuracy, as in every game (50 · 75 · 90 %); a round the microphone mostly missed earns none
  v_stars := least(v_stars, case when v_low or v_acc is null then 0 when v_acc >= .9 then 3 when v_acc >= .75 then 2 when v_acc >= .5 then 1 else 0 end);
  today := public.lb_today(u);
  if off then
    d := (played at time zone coalesce((select x.tz from public.user_stats x where x.user_id = u), 'Asia/Tbilisi'))::date;
    dur_eff := least(v_dur, 900);
  else d := today; dur_eff := least(v_dur, greatest(1, ceil(elapsed))::integer); end if;

  -- the personal record
  select * into o from public.game_records x where x.user_id = u and x.game = s.game and x.level = s.level and x.diff = s.diff for update;
  had := found; first_play := not had;
  improved := had and v_score > o.best_score and not v_low;
  if had then
    select 1 + count(*) into rank_before from public.game_records x join public.user_stats us on us.user_id = x.user_id
      where x.game = s.game and x.level = s.level and x.diff = s.diff and x.best_score > o.best_score and (us.public or x.user_id = u) and not public.community_banned(x.user_id);
  end if;
  insert into public.game_records as x (user_id, game, level, diff, best_score, best_combo, best_acc, stars, best_time, attempts, last_score, last_at, best_at, first_star_at)
    values (u, s.game, s.level, s.diff, case when v_low then 0 else v_score end, v_combo, coalesce(v_acc, 0), v_stars,
      case when s.game = 'hunt' and v_find > 0 then v_find end, 1, v_score, now(), case when v_low then null else now() end, case when v_stars > 0 then now() end)
    on conflict (user_id, game, level, diff) do update set
      best_score = greatest(x.best_score, excluded.best_score), best_combo = greatest(x.best_combo, excluded.best_combo),
      best_acc = greatest(x.best_acc, excluded.best_acc), stars = greatest(x.stars, excluded.stars),
      best_time = case when excluded.best_time is null then x.best_time when x.best_time is null then excluded.best_time else least(x.best_time, excluded.best_time) end,
      attempts = x.attempts + 1, last_score = excluded.last_score, last_at = now(),
      best_at = case when excluded.best_score > x.best_score then now() else x.best_at end,
      first_star_at = coalesce(x.first_star_at, excluded.first_star_at);
  if not v_low then
    select 1 + count(*) into rank_after from public.game_records x join public.user_stats us on us.user_id = x.user_id
      where x.game = s.game and x.level = s.level and x.diff = s.diff and x.best_score > greatest(v_score, coalesce(o.best_score, 0)) and (us.public or x.user_id = u) and not public.community_banned(x.user_id);
  end if;

  -- XP: the app's own (correct notes + 5 a minute) and its bonuses: +20 the first star, +10 each new star, +15 a new best, +25 the daily challenge
  if not v_low then
    bonus := (case when coalesce(o.stars, 0) = 0 and v_stars > 0 then 20 else 0 end) + 10 * greatest(0, v_stars - coalesce(o.stars, 0)) + (case when improved then 15 else 0 end);
  end if;
  v_xp := least(v_hits, 2000) + round(dur_eff / 60.0 * 5)::integer + bonus;
  select x.level into lvl_before from public.user_stats x where x.user_id = u;
  perform public.lb_award_xp(u, v_xp, 'game', s.id::text, d);
  if coalesce((r->>'daily')::boolean, false) and not v_low and public.lb_award_xp(u, 25, 'daily', d::text, d) then xp_daily := 25; end if;

  -- the stats
  update public.user_stats x set
    games_played = x.games_played + 1, games_completed = x.games_completed + (case when v_stars > 0 then 1 else 0 end),
    best_combo = greatest(x.best_combo, case when v_low then 0 else v_combo end),
    best_acc = greatest(x.best_acc, case when not v_low and v_total >= 20 and v_acc is not null then v_acc else 0 end),
    records = x.records + (case when improved then 1 else 0 end),
    stages = (select count(*) from (select distinct g.game, g.level from public.game_records g where g.user_id = u and g.stars > 0) q),
    stars = (select coalesce(sum(g.stars), 0) from public.game_records g where g.user_id = u),
    updated_at = now()
  where x.user_id = u;
  -- a day of practice: today, or for a round synced late, the day it was played if that was yesterday or today
  if v_hits > 0 and not v_low and d >= today - 1 then perform public.lb_touch_day(u, d); end if;
  got := public.lb_check_achievements(u);

  -- friends this round passed on the same task
  if improved or (first_play and not v_low) then
    key := s.game || ':' || s.level || ':' || s.diff;
    for f in select x.user_id, x.best_score from public.game_records x
      where x.game = s.game and x.level = s.level and x.diff = s.diff and x.user_id <> u
        and x.user_id in (select public.lb_friends(u)) and x.best_score >= coalesce(o.best_score, 0) and x.best_score < v_score loop
      perform public.lb_notify(f.user_id, 'lb_passed', u, jsonb_build_object('name', public.display_of(u), 's', v_score, 'g', s.game, 'l', s.level, 'd', s.diff),
        'games:' || key, 'lbp:' || key || ':' || u);
    end loop;
  end if;

  -- a challenge: the second result decides
  if s.challenge_id is not null then
    if u = c.from_user and c.from_session is null then update public.game_challenges x set from_session = s.id, from_score = v_score, from_acc = v_acc where x.id = c.id;
    elsif u = c.to_user and c.to_session is null then update public.game_challenges x set to_session = s.id, to_score = v_score, to_acc = v_acc, status = 'accepted' where x.id = c.id; end if;
    select * into c from public.game_challenges x where x.id = c.id;
    if c.from_session is not null and c.to_session is not null and c.status <> 'done' then
      update public.game_challenges x set status = 'done', done_at = now(),
        winner = case when c.from_score > c.to_score then c.from_user when c.to_score > c.from_score then c.to_user end where x.id = c.id;
      perform public.lb_notify(c.from_user, 'lb_challenge_done', c.to_user, jsonb_build_object('name', public.display_of(c.to_user), 'id', c.id), 'records:challenges', 'lbc:' || c.id);
      perform public.lb_notify(c.to_user, 'lb_challenge_done', c.from_user, jsonb_build_object('name', public.display_of(c.from_user), 'id', c.id), 'records:challenges', 'lbc:' || c.id);
    end if;
  end if;

  select * into st from public.user_stats x where x.user_id = u;
  select * into o from public.game_records x where x.user_id = u and x.game = s.game and x.level = s.level and x.diff = s.diff;
  res := jsonb_build_object('ok', true, 'xp', v_xp + xp_daily, 'xpTotal', st.xp, 'level', st.level, 'levelBefore', lvl_before,
    'improved', improved, 'first', first_play, 'best', o.best_score, 'stars', v_stars, 'rankBefore', rank_before, 'rank', rank_after,
    'top1', rank_after = 1 and (rank_before is null or rank_before > 1), 'ach', to_jsonb(got), 'streak', public.lb_cur_streak(st), 'bestStreak', st.best_streak);
  update public.game_sessions x set status = 'done', finished_at = now(), dur_s = v_dur, score = v_score, acc = v_acc, stars = v_stars, max_combo = v_combo,
    hits = v_hits, total = v_total, mistakes = v_miss, xp = v_xp + xp_daily, day = d, result = res where x.id = s.id;
  return res;
end $$;

-- ===================================================================== XP outside the games
/** source: lesson (a stage passed, 30) · mastered (100) · theory (10) · solfege (20) · goal (the day's minutes, 25) · practice (a session's
    correct notes + 5 a minute, at most 300, at most 600 a day). Each (source, ref) once; at most 1200 a day in all. */
create or replace function public.xp_claim(p_source text, p_ref text, p_amount integer default 0) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); d date; amt integer; today_sum integer; added boolean; st public.user_stats%rowtype; got text[] := '{}';
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  if p_ref is null or char_length(p_ref) not between 1 and 120 then raise exception 'invalid-ref'; end if;
  perform public.lb_ensure(u);
  d := public.lb_today(u);
  amt := case p_source when 'lesson' then 30 when 'mastered' then 100 when 'theory' then 10 when 'solfege' then 20 when 'goal' then 25
    when 'practice' then least(greatest(coalesce(p_amount, 0), 0), 300) else null end;
  if amt is null then raise exception 'invalid-source'; end if;
  if p_source = 'goal' then p_ref := d::text; end if;   -- once a day, the server's day
  if p_source = 'practice' then
    if exists (select 1 from public.xp_events x where x.user_id = u and x.source = 'practice' and x.created_at > now() - interval '10 seconds') then raise exception 'slow-down'; end if;
    select coalesce(sum(x.amount), 0) into today_sum from public.xp_events x where x.user_id = u and x.source = 'practice' and x.day = d;
    amt := least(amt, greatest(0, 600 - today_sum));
  end if;
  select coalesce(sum(x.amount), 0) into today_sum from public.xp_events x where x.user_id = u and x.day = d and x.source in ('lesson', 'mastered', 'theory', 'solfege', 'goal', 'practice');
  amt := least(amt, greatest(0, 1200 - today_sum));
  added := public.lb_award_xp(u, amt, p_source, p_ref, d);
  if added then
    if p_source in ('lesson', 'mastered') then
      update public.user_stats x set lessons = (select count(distinct split_part(e.ref, ':', 1)) from public.xp_events e where e.user_id = u and e.source in ('lesson', 'mastered')) where x.user_id = u;
    end if;
    if p_source in ('lesson', 'mastered') or (p_source = 'practice' and amt > 0) then perform public.lb_touch_day(u, d); end if;
    got := public.lb_check_achievements(u);
  end if;
  select * into st from public.user_stats x where x.user_id = u;
  return jsonb_build_object('added', added, 'xp', case when added then amt else 0 end, 'xpTotal', st.xp, 'level', st.level, 'ach', to_jsonb(got), 'streak', public.lb_cur_streak(st));
end $$;

/** the member's own settings: time zone (at most once a day), whether others see their records, up to three medals on the profile */
create or replace function public.lb_set_prefs(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); z text := nullif(p->>'tz', ''); f text[];
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  perform public.lb_ensure(u);
  if z is not null then
    begin perform now() at time zone z; exception when others then z := null; end;
    if z is not null then update public.user_stats x set tz = z, tz_at = now() where x.user_id = u and x.tz <> z and (x.tz_at is null or x.tz_at < now() - interval '20 hours'); end if;
  end if;
  if jsonb_typeof(p->'public') = 'boolean' then update public.user_stats x set public = (p->>'public')::boolean where x.user_id = u; end if;
  if jsonb_typeof(p->'featured') = 'array' then
    select coalesce(array_agg(z.v order by z.n), '{}') into f from (
      select distinct on (e.v) e.v, e.n from jsonb_array_elements_text(p->'featured') with ordinality as e(v, n)
      where exists (select 1 from public.user_achievements a where a.user_id = u and a.ach_id = e.v) order by e.v, e.n) z;
    if cardinality(f) > 3 then f := f[1:3]; end if;
    update public.user_stats x set featured = f where x.user_id = u;
  end if;
end $$;

-- ===================================================================== the boards
/** every member's value on one board between two moments ('-infinity' → all time). Only members with something to show. */
create or replace function public.lb_values(p_cat text, p_from timestamptz, p_to timestamptz, p_game text default null, p_level text default null, p_diff text default null)
returns table (user_id uuid, value numeric, reached timestamptz)
language plpgsql stable security definer set search_path = public as $$
declare all_time boolean := p_from = '-infinity'::timestamptz;
begin
  if all_time then
    return query
    select s.user_id, v.val, case when p_cat in ('xp', 'overall', 'level') then s.xp_at else s.updated_at end from public.user_stats s
    cross join lateral (select case p_cat
      when 'overall' then s.xp + 20 * s.stages + 10 * s.stars + 30 * (select count(*) from public.user_achievements a where a.user_id = s.user_id)
      when 'xp' then s.xp when 'level' then s.level when 'stages' then s.stages when 'best_streak' then s.best_streak
      when 'cur_streak' then public.lb_cur_streak(s) when 'stars' then s.stars when 'combo' then s.best_combo
      when 'acc' then round(s.best_acc * 100, 1) when 'games' then s.games_played when 'lessons' then s.lessons else 0 end::numeric as val) v
    where p_cat <> 'game' and v.val > 0
    union all
    select g.user_id, g.best_score::numeric, g.best_at from public.game_records g
    where p_cat = 'game' and g.game = p_game and g.level = p_level and g.diff = p_diff and g.best_score > 0;
    return;
  end if;
  return query
  with ev as (select e.user_id, sum(e.amount)::numeric as xp, max(e.created_at) as at from public.xp_events e
              where e.created_at >= p_from and e.created_at < p_to and e.source <> 'legacy' group by e.user_id),
       ses as (select x.user_id, x.score, x.max_combo, x.acc, x.total, x.finished_at, x.game, x.level, x.diff from public.game_sessions x
               where x.status = 'done' and x.finished_at >= p_from and x.finished_at < p_to)
  select q.user_id, q.val, q.at from (
    select ev.user_id, ev.xp
      + 30 * (select count(*) from public.user_achievements a where a.user_id = ev.user_id and a.earned_at >= p_from and a.earned_at < p_to)
      + 20 * (select count(*) from (select distinct g.game, g.level from public.game_records g where g.user_id = ev.user_id and g.first_star_at >= p_from and g.first_star_at < p_to) z) as val, ev.at
      from ev where p_cat = 'overall'
    union all select ev.user_id, ev.xp, ev.at from ev where p_cat = 'xp'
    union all select g.user_id, count(distinct (g.game, g.level))::numeric, max(g.first_star_at) from public.game_records g
      where p_cat = 'stages' and g.first_star_at >= p_from and g.first_star_at < p_to group by g.user_id
    union all select ses.user_id, max(ses.max_combo)::numeric, max(ses.finished_at) from ses where p_cat = 'combo' group by ses.user_id
    union all select ses.user_id, round(max(ses.acc) * 100, 1), max(ses.finished_at) from ses where p_cat = 'acc' and ses.total >= 20 group by ses.user_id
    union all select ses.user_id, count(*)::numeric, max(ses.finished_at) from ses where p_cat = 'games' group by ses.user_id
    union all select e.user_id, count(distinct split_part(e.ref, ':', 1))::numeric, max(e.created_at) from public.xp_events e
      where p_cat = 'lessons' and e.source in ('lesson', 'mastered') and e.created_at >= p_from and e.created_at < p_to group by e.user_id
    union all select ses.user_id, max(ses.score)::numeric, max(ses.finished_at) from ses
      where p_cat = 'game' and ses.game = p_game and ses.level = p_level and ses.diff = p_diff group by ses.user_id
  ) q where q.val > 0;
end $$;

/** ranked: equal values share a place; among them the one who got there first is listed first */
create or replace function public.lb_ranked(viewer uuid, p_cat text, p_period text, p_scope text, p_game text, p_level text, p_diff text)
returns table (user_id uuid, value numeric, rnk integer, ord bigint)
language sql stable security definer set search_path = public as $$
  with v as (select * from public.lb_values(p_cat, public.lb_from(p_period), now() + interval '1 second', p_game, p_level, p_diff)),
  e as (
    select v.* from v join public.user_stats s on s.user_id = v.user_id
    where not public.community_banned(v.user_id)
      and (case when p_scope = 'friends' then v.user_id in (select public.lb_friends(viewer)) else (s.public or v.user_id = viewer) end)
  )
  select e.user_id, e.value, (rank() over (order by e.value desc))::integer, row_number() over (order by e.value desc, e.reached asc nulls last, e.user_id)
  from e;
$$;

/** the start of each day is kept (top 1000 of the overall and XP boards): a place's change is measured from it.
    Closed weeks and months keep their top 100 and crown their champions. Runs at most once per day and board. */
create or replace function public.lb_close_periods() returns void
language plpgsql security definer set search_path = public as $$
declare today date := (now() at time zone 'Asia/Tbilisi')::date; c text; k text; ps date; pf timestamptz; pt timestamptz; r record; prev integer;
begin
  foreach c in array array['overall', 'xp'] loop
    if not exists (select 1 from public.leaderboard_snapshots x where x.kind = 'day' and x.period_start = today and x.cat = c) then
      for r in select q.user_id, q.rnk, q.value from public.lb_ranked(null, c, 'all', 'all', null, null, null) q where q.ord <= 1000 loop
        insert into public.leaderboard_snapshots (kind, period_start, cat, user_id, rank, value) values ('day', today, c, r.user_id, r.rnk, r.value) on conflict do nothing;
        if c = 'overall' and r.rnk <= 100 then
          select x.rank into prev from public.leaderboard_snapshots x where x.kind = 'day' and x.cat = 'overall' and x.user_id = r.user_id and x.period_start < today order by x.period_start desc limit 1;
          if prev is not null and r.rnk < prev then perform public.lb_notify(r.user_id, 'lb_rank', null, jsonb_build_object('n', r.rnk), 'records', 'lb_rank'); end if;
          if r.rnk <= 10 then perform public.lb_check_achievements(r.user_id); end if;
        end if;
      end loop;
    end if;
  end loop;
  foreach k in array array['week', 'month'] loop
    pt := public.lb_from(k);
    pf := case k when 'week' then pt - interval '7 days' else (date_trunc('month', (pt at time zone 'Asia/Tbilisi') - interval '1 day')) at time zone 'Asia/Tbilisi' end;
    ps := (pf at time zone 'Asia/Tbilisi')::date;
    if exists (select 1 from public.leaderboard_snapshots x where x.kind = k and x.period_start = ps and x.cat = 'xp') then continue; end if;
    for r in select q.user_id, q.value, (rank() over (order by q.value desc))::integer as rnk, row_number() over (order by q.value desc, q.reached, q.user_id) as ord
             from public.lb_values('xp', pf, pt) q where not public.community_banned(q.user_id) order by 4 limit 100 loop
      insert into public.leaderboard_snapshots (kind, period_start, cat, user_id, rank, value) values (k, ps, 'xp', r.user_id, r.rnk, r.value) on conflict do nothing;
      if r.rnk = 1 then
        insert into public.user_achievements (user_id, ach_id) values (r.user_id, k || '_champ') on conflict do nothing;
        if found then perform public.lb_award_xp(r.user_id, case k when 'week' then 50 else 100 end, 'achievement', k || '_champ', public.lb_today(r.user_id)); end if;
        perform public.lb_notify(r.user_id, 'lb_champion', null, jsonb_build_object('k', k), 'records', 'lb_champ:' || k || ':' || ps);
      end if;
    end loop;
  end loop;
end $$;

/** one page of a board. cat: overall · xp · level · stages · best_streak · cur_streak · stars · combo · acc · games · lessons · game
    period: day · week · month · all (level, streaks and stars are all-time). scope: all · friends */
create or replace function public.leaderboard(p_cat text, p_period text default 'all', p_scope text default 'all', p_game text default null,
  p_level text default null, p_diff text default null, p_lim integer default 50, p_off integer default 0)
returns table (rank integer, user_id uuid, display_name text, nickname text, avatar_url text, level integer, value numeric, vip boolean,
  medal text, change integer, me boolean)
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); snap date;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  if p_cat not in ('overall', 'xp', 'level', 'stages', 'best_streak', 'cur_streak', 'stars', 'combo', 'acc', 'games', 'lessons', 'game') then raise exception 'invalid-board'; end if;
  if p_cat in ('level', 'best_streak', 'cur_streak', 'stars') then p_period := 'all'; end if;
  if p_period not in ('day', 'week', 'month', 'all') then p_period := 'all'; end if;
  perform public.lb_close_periods();
  select max(x.period_start) into snap from public.leaderboard_snapshots x where x.kind = 'day' and x.cat = p_cat;
  return query
  select q.rnk, q.user_id, p.display_name, p.nickname, p.avatar_url, coalesce(s.level, 0), q.value,
    (p.vip_until is not null and p.vip_until > now()),
    coalesce(s.featured[1], (select a.ach_id from public.user_achievements a join public.achievements c on c.id = a.ach_id where a.user_id = q.user_id
      order by case c.rarity when 'legendary' then 4 when 'epic' then 3 when 'rare' then 2 else 1 end desc, a.earned_at desc limit 1)),
    case when p_period = 'all' and p_scope = 'all' and snap is not null then
      (select x.rank from public.leaderboard_snapshots x where x.kind = 'day' and x.period_start = snap and x.cat = p_cat and x.user_id = q.user_id) - q.rnk end,
    q.user_id = u
  from public.lb_ranked(u, p_cat, p_period, p_scope, p_game, p_level, p_diff) q
  join public.profiles p on p.id = q.user_id
  left join public.user_stats s on s.user_id = q.user_id
  where not public.blocked_between(u, q.user_id)
  order by q.ord
  limit least(greatest(coalesce(p_lim, 50), 1), 100) offset greatest(coalesce(p_off, 0), 0);
end $$;

/** my own place on a board — also far below the first page — and how much the one above me has more */
create or replace function public.leaderboard_me(p_cat text, p_period text default 'all', p_scope text default 'all', p_game text default null,
  p_level text default null, p_diff text default null)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); me record; next_v numeric; next_n text; n integer; snap integer;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  if p_cat in ('level', 'best_streak', 'cur_streak', 'stars') then p_period := 'all'; end if;
  create temporary table if not exists lb_tmp (user_id uuid, value numeric, rnk integer, ord bigint) on commit drop;
  truncate lb_tmp;
  insert into lb_tmp select * from public.lb_ranked(u, p_cat, p_period, p_scope, p_game, p_level, p_diff);
  select count(*) into n from lb_tmp;
  select * into me from lb_tmp t where t.user_id = u;
  if not found then return jsonb_build_object('rank', null, 'value', 0, 'players', n); end if;
  select t.value, public.display_of(t.user_id) into next_v, next_n from lb_tmp t where t.value > me.value and not public.blocked_between(u, t.user_id) order by t.value asc, t.ord desc limit 1;
  if p_period = 'all' and p_scope = 'all' then
    select x.rank into snap from public.leaderboard_snapshots x where x.kind = 'day' and x.cat = p_cat and x.user_id = u order by x.period_start desc limit 1;
  end if;
  return jsonb_build_object('rank', me.rnk, 'value', me.value, 'players', n, 'next', next_v, 'nextName', next_n,
    'gap', case when next_v is not null then next_v - me.value end, 'change', case when snap is not null then snap - me.rnk end);
end $$;

-- ===================================================================== a profile's records, my medals, the community
create or replace function public.lb_profile(target uuid default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); t uuid := coalesce(target, auth.uid()); s public.user_stats%rowtype; ranks jsonb; recs jsonb; medals jsonb; week jsonb; ch jsonb;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  if t = u then perform public.lb_ensure(u); perform public.lb_adopt_legacy(u); end if;
  if not public.lb_visible(u, t) then return jsonb_build_object('visible', false); end if;
  select * into s from public.user_stats x where x.user_id = t;
  if not found then return jsonb_build_object('visible', true, 'empty', true, 'public', true); end if;
  select jsonb_object_agg(c, (select q.rnk from public.lb_ranked(u, c, 'all', 'all', null, null, null) q where q.user_id = t))
    into ranks from unnest(array['overall', 'xp', 'stars', 'combo', 'best_streak']) c;
  select coalesce(jsonb_agg(jsonb_build_object('g', g.game, 'l', g.level, 'd', g.diff, 'best', g.best_score, 'combo', g.best_combo, 'acc', g.best_acc,
      'stars', g.stars, 'time', g.best_time, 'plays', g.attempts, 'last', g.last_score, 'lastAt', g.last_at, 'at', g.best_at,
      'rank', (select 1 + count(*) from public.game_records y join public.user_stats ys on ys.user_id = y.user_id
               where y.game = g.game and y.level = g.level and y.diff = g.diff and y.best_score > g.best_score and (ys.public or y.user_id = u) and not public.community_banned(y.user_id)))
      order by g.best_at desc nulls last), '[]'::jsonb)
    into recs from public.game_records g where g.user_id = t;
  select coalesce(jsonb_agg(jsonb_build_object('id', a.ach_id, 'at', a.earned_at) order by a.earned_at desc), '[]'::jsonb) into medals from public.user_achievements a where a.user_id = t;
  if t = u then
    select coalesce(jsonb_agg(to_char(x.day, 'YYYY-MM-DD') order by x.day), '[]'::jsonb) into week from public.activity_days x where x.user_id = u and x.day > public.lb_today(u) - 28;
  end if;
  return jsonb_build_object('visible', true, 'public', s.public, 'xp', s.xp, 'level', s.level, 'games', s.games_played, 'completed', s.games_completed,
    'stages', s.stages, 'stars', s.stars, 'combo', s.best_combo, 'acc', s.best_acc, 'records', s.records, 'lessons', s.lessons,
    'streak', public.lb_cur_streak(s), 'bestStreak', s.best_streak, 'lastDay', s.last_day, 'featured', to_jsonb(s.featured),
    'ranks', ranks, 'games_list', recs, 'medals', medals, 'days', week, 'today', case when t = u then public.lb_today(u) end, 'tz', case when t = u then s.tz end);
end $$;

/** every medal with my progress */
create or replace function public.lb_medals() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  perform public.lb_ensure(u);
  return (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'rarity', c.rarity, 'goal', c.goal, 'metric', c.metric,
      'value', public.lb_ach_value(u, c.metric), 'at', a.earned_at,
      'owners', (select count(*) from public.user_achievements z where z.ach_id = c.id)) order by c.sort), '[]'::jsonb)
    from public.achievements c left join public.user_achievements a on a.ach_id = c.id and a.user_id = u);
end $$;

/** the community page's blocks: the week's best, the month's champions, the best players, new records, friends' medals, popular challenges */
create or replace function public.lb_community() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); week jsonb; champs jsonb; best jsonb; recs jsonb; fmed jsonb; pop jsonb;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  perform public.lb_close_periods();
  select coalesce(jsonb_agg(row_to_json(x)::jsonb), '[]'::jsonb) into week from public.leaderboard('xp', 'week', 'all', null, null, null, 5, 0) x;
  select coalesce(jsonb_agg(row_to_json(x)::jsonb), '[]'::jsonb) into best from public.leaderboard('overall', 'all', 'all', null, null, null, 5, 0) x;
  select coalesce(jsonb_agg(jsonb_build_object('user_id', x.user_id, 'kind', x.kind, 'from', x.period_start, 'value', x.value, 'name', p.display_name,
      'nick', p.nickname, 'avatar', p.avatar_url) order by x.period_start desc), '[]'::jsonb) into champs
    from (select * from public.leaderboard_snapshots z where z.kind in ('week', 'month') and z.cat = 'xp' and z.rank = 1 order by z.period_start desc limit 6) x
    join public.profiles p on p.id = x.user_id where public.lb_visible(u, x.user_id);
  select coalesce(jsonb_agg(y.o order by y.at desc), '[]'::jsonb) into recs from (
    select jsonb_build_object('user_id', g.user_id, 'g', g.game, 'l', g.level, 'd', g.diff, 'best', g.best_score, 'at', g.best_at,
      'name', p.display_name, 'nick', p.nickname, 'avatar', p.avatar_url) as o, g.best_at as at
    from public.game_records g join public.profiles p on p.id = g.user_id
    where g.best_at > now() - interval '14 days' and not g.legacy and public.lb_visible(u, g.user_id)
    order by g.best_at desc limit 8) y;
  select coalesce(jsonb_agg(y.o order by y.at desc), '[]'::jsonb) into fmed from (
    select jsonb_build_object('user_id', a.user_id, 'id', a.ach_id, 'at', a.earned_at, 'name', p.display_name, 'nick', p.nickname, 'avatar', p.avatar_url) as o, a.earned_at as at
    from public.user_achievements a join public.profiles p on p.id = a.user_id
    where a.user_id in (select public.lb_friends(u)) and a.user_id <> u and a.earned_at > now() - interval '30 days' and not public.blocked_between(u, a.user_id)
    order by a.earned_at desc limit 8) y;
  select coalesce(jsonb_agg(jsonb_build_object('g', z.game, 'l', z.level, 'd', z.diff, 'n', z.n) order by z.n desc), '[]'::jsonb) into pop
    from (select c.game, c.level, c.diff, count(*) as n from public.game_challenges c where c.created_at > now() - interval '30 days' group by 1, 2, 3 order by 4 desc limit 5) z;
  return jsonb_build_object('week', week, 'champions', champs, 'best', best, 'records', recs, 'friendMedals', fmed, 'popular', pop);
end $$;

-- ===================================================================== challenges between friends
/** a challenge to a friend on the task of one of my finished rounds (its score is my side) */
create or replace function public.challenge_send(p_to uuid, p_session uuid) returns bigint
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); s public.game_sessions%rowtype; cid bigint;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  if p_to is null or p_to = u or not exists (select 1 from public.friendships f where f.status = 'accepted' and ((f.a = u and f.b = p_to) or (f.b = u and f.a = p_to))) then raise exception 'not-friends'; end if;
  if public.blocked_between(u, p_to) then raise exception 'not-allowed' using errcode = '42501'; end if;
  select * into s from public.game_sessions x where x.id = p_session and x.user_id = u and x.status = 'done';
  if not found then raise exception 'no-round'; end if;
  if s.game not in ('rush', 'rhythm', 'memory', 'hunt') or s.seed is null then raise exception 'not-challengeable'; end if;
  if (select count(*) from public.game_challenges c where c.from_user = u and c.status = 'pending' and c.expires_at > now()) >= 20 then raise exception 'slow-down'; end if;
  if exists (select 1 from public.game_challenges c where c.from_session = p_session and c.to_user = p_to) then raise exception 'already-sent'; end if;
  insert into public.game_challenges (from_user, to_user, game, level, diff, seed, from_session, from_score, from_acc)
    values (u, p_to, s.game, s.level, s.diff, s.seed, s.id, s.score, s.acc) returning id into cid;
  perform public.lb_notify(p_to, 'lb_challenge', u, jsonb_build_object('name', public.display_of(u), 'id', cid, 'g', s.game), 'records:challenges', 'lbch:' || cid);
  return cid;
end $$;

create or replace function public.challenge_respond(p_id bigint, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  update public.game_challenges c set status = case when p_accept then 'accepted' else 'declined' end, done_at = case when p_accept then null else now() end
    where c.id = p_id and c.to_user = u and c.status = 'pending' and c.expires_at > now();
  if not found then raise exception 'challenge-closed'; end if;
  update public.notifications n set read_at = now() where n.user_id = u and n.tag = 'lbch:' || p_id and n.read_at is null;
end $$;

create or replace function public.my_challenges() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  update public.game_challenges c set status = 'expired' where u in (c.from_user, c.to_user) and c.status in ('pending', 'accepted') and c.expires_at < now();
  return (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'g', c.game, 'l', c.level, 'd', c.diff, 'seed', c.seed, 'status', c.status,
      'mine', c.from_user = u, 'other', case when c.from_user = u then c.to_user else c.from_user end,
      'name', public.display_of(case when c.from_user = u then c.to_user else c.from_user end),
      'avatar', (select p.avatar_url from public.profiles p where p.id = case when c.from_user = u then c.to_user else c.from_user end),
      'myScore', case when c.from_user = u then c.from_score else c.to_score end, 'theirScore', case when c.from_user = u then c.to_score else c.from_score end,
      'myAcc', case when c.from_user = u then c.from_acc else c.to_acc end, 'theirAcc', case when c.from_user = u then c.to_acc else c.from_acc end,
      'won', case when c.winner is null then null else c.winner = u end, 'at', c.created_at, 'expires', c.expires_at) order by c.created_at desc), '[]'::jsonb)
    from (select * from public.game_challenges x where u in (x.from_user, x.to_user) and not public.blocked_between(x.from_user, x.to_user) order by x.created_at desc limit 40) c);
end $$;

-- ===================================================================== sharing a medal or a record in the Community
-- The member chooses to share; the server writes the post from its own data (never the client's numbers): a feed post of kind
-- 'achievement' that likes, comments, saves and shares work on like any other. One post per medal (per record score), three a day.
-- the post kind itself: like a text post it has no file (existing rows already satisfy both new checks)
alter table public.feed_posts drop constraint if exists feed_posts_kind_check;
alter table public.feed_posts add constraint feed_posts_kind_check check (kind = any (array['text', 'photo', 'video', 'audio', 'achievement']));
alter table public.feed_posts drop constraint if exists feed_posts_check;
alter table public.feed_posts add constraint feed_posts_check check ((kind in ('text', 'achievement')) = (media_path is null));

create table if not exists public.achievement_shares (
  user_id uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('medal', 'record')),
  ref text not null,
  post_id bigint,
  created_at timestamptz not null default now(),
  primary key (user_id, kind, ref)
);
alter table public.achievement_shares enable row level security;
drop policy if exists "own shares" on public.achievement_shares;
create policy "own shares" on public.achievement_shares for select using (user_id = auth.uid());
revoke insert, update, delete on public.achievement_shares from anon, authenticated;

create or replace function public.share_achievement(p_kind text, p_ref text, p_caption text default '') returns bigint
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); a public.user_achievements%rowtype; g public.game_records%rowtype; parts text[]; meta jsonb; key text; pid bigint;
begin
  if u is null then raise exception 'not-authenticated' using errcode = '28000'; end if;
  if public.community_banned(u) then raise exception 'not-allowed' using errcode = '42501'; end if;
  if (select count(*) from public.achievement_shares x where x.user_id = u and x.created_at > now() - interval '1 day') >= 3 then raise exception 'slow-down'; end if;
  if p_kind = 'medal' then
    select * into a from public.user_achievements x where x.user_id = u and x.ach_id = p_ref;
    if not found then raise exception 'not-yours'; end if;
    meta := jsonb_build_object('ach', a.ach_id, 'at', a.earned_at, 'dur', 1); key := a.ach_id;
  elsif p_kind = 'record' then
    parts := string_to_array(coalesce(p_ref, ''), ':');
    if array_length(parts, 1) <> 3 then raise exception 'not-yours'; end if;
    select * into g from public.game_records x where x.user_id = u and x.game = parts[1] and x.level = parts[2] and x.diff = parts[3] and x.best_score > 0;
    if not found then raise exception 'not-yours'; end if;
    meta := jsonb_build_object('g', g.game, 'l', g.level, 'd', g.diff, 'best', g.best_score, 'stars', g.stars, 'acc', g.best_acc, 'at', coalesce(g.best_at, g.last_at), 'dur', 1);
    key := p_ref || ':' || g.best_score;
  else raise exception 'invalid-kind';
  end if;
  insert into public.achievement_shares (user_id, kind, ref) values (u, p_kind, key) on conflict do nothing;
  if not found then raise exception 'already-shared'; end if;
  perform set_config('pd.lb_share', '1', true);
  insert into public.feed_posts (kind, caption, media_meta, visibility) values ('achievement', left(coalesce(p_caption, ''), 200), meta, 'public') returning id into pid;
  perform set_config('pd.lb_share', '', true);
  update public.achievement_shares x set post_id = pid where x.user_id = u and x.kind = p_kind and x.ref = key;
  return pid;
end $$;

-- the feed, its lists and the tag search show these posts too; the guard lets only share_achievement write one.
-- Patched from the live definitions themselves, so whatever version the server runs keeps everything else it does.
do $$
declare f record; def text; nd text;
begin
  for f in select p.oid, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname in ('feed', 'feed_list', 'tag_search', 'feed_post_guard') loop
    def := pg_get_functiondef(f.oid);
    if f.proname = 'feed_post_guard' then
      if position('pd.lb_share' in def) > 0 then continue; end if;
      nd := regexp_replace(def, '(\n\s*)if new\.kind not in \(''video'', ''audio''\) then',
        E'\\1if new.kind = ''achievement'' then\\1  if coalesce(current_setting(''pd.lb_share'', true), '''') <> ''1'' then raise exception ''media-only'' using errcode = ''22023''; end if;\\1  return new;\\1end if;\\1if new.kind not in (''video'', ''audio'') then');
    else
      nd := replace(def, 'kind in (''video'', ''audio'')', 'kind in (''video'', ''audio'', ''achievement'')');
      nd := replace(nd, 'kind in (''video'', ''audio'', ''achievement'', ''achievement'')', 'kind in (''video'', ''audio'', ''achievement'')');
    end if;
    if nd is distinct from def then execute nd; end if;
  end loop;
end $$;

-- ===================================================================== what members already had: brought over once
do $$
declare r record; u uuid; x bigint; m jsonb; k text; v jsonb; parts text[]; dn jsonb; d date; today date := (now() at time zone 'Asia/Tbilisi')::date;
begin
  if exists (select 1 from public.server_config c where c.key = 'lb_legacy_done') then return; end if;
  for r in select p.id, p.xp as pxp, g.data from public.profiles p left join public.progress g on g.user_id = p.id loop
    u := r.id;
    insert into public.user_stats (user_id, tz) values (u, coalesce((select s.tz from public.notify_settings s where s.user_id = u), 'Asia/Tbilisi')) on conflict do nothing;
    -- XP: the larger of the profile's and the backup's copy, never less than either
    x := greatest(coalesce(r.pxp, 0), case when jsonb_typeof(r.data->'xp') = 'number' then least((r.data->>'xp')::numeric, 1000000)::bigint else 0 end);
    if x > 0 then
      insert into public.xp_events (user_id, amount, source, ref, day) values (u, x, 'legacy', 'before-2026-12-03', today) on conflict do nothing;
      update public.user_stats s set xp = x, level = public.lb_level(x) where s.user_id = u;
    end if;
    -- game records (games.best: { v, map: { 'game:level:diff': { best, acc, stars, combo, plays, first, last } } })
    m := r.data->'games.best'->'map';
    if jsonb_typeof(m) = 'object' then
      for k, v in select * from jsonb_each(m) loop
        parts := string_to_array(k, ':');
        if array_length(parts, 1) <> 3 or parts[1] not in ('rush', 'rhythm', 'memory', 'hunt', 'chord', 'song', 'band') or jsonb_typeof(v) <> 'object' then continue; end if;
        begin
          insert into public.game_records (user_id, game, level, diff, best_score, best_combo, best_acc, stars, attempts, last_at, best_at, first_star_at, legacy)
          values (u, parts[1], left(parts[2], 80), left(parts[3], 20), least(greatest(coalesce((v->>'best')::numeric, 0), 0), 1000000)::integer,
            least(greatest(coalesce((v->>'combo')::numeric, 0), 0), 2000)::integer, least(greatest(coalesce((v->>'acc')::numeric, 0), 0), 1),
            least(greatest(coalesce((v->>'stars')::numeric, 0), 0), 3)::smallint, least(greatest(coalesce((v->>'plays')::numeric, 1), 1), 100000)::integer,
            to_timestamp(least(coalesce((v->>'last')::numeric, 0), extract(epoch from now()) * 1000) / 1000.0),
            to_timestamp(least(coalesce((v->>'last')::numeric, 0), extract(epoch from now()) * 1000) / 1000.0),
            case when coalesce((v->>'stars')::numeric, 0) > 0 then to_timestamp(least(coalesce((v->>'first')::numeric, 0), extract(epoch from now()) * 1000) / 1000.0) end, true)
          on conflict do nothing;
        exception when others then null;
        end;
      end loop;
      update public.user_stats s set
        games_played = greatest(s.games_played, coalesce((select sum(g.attempts) from public.game_records g where g.user_id = u), 0)::integer,
          coalesce(jsonb_array_length(case when jsonb_typeof(r.data->'games.hist'->'list') = 'array' then r.data->'games.hist'->'list' end), 0)),
        games_completed = coalesce((select count(*) from public.game_records g where g.user_id = u and g.stars > 0), 0),
        stages = (select count(*) from (select distinct g.game, g.level from public.game_records g where g.user_id = u and g.stars > 0) q),
        stars = coalesce((select sum(g.stars) from public.game_records g where g.user_id = u), 0),
        best_combo = coalesce((select max(g.best_combo) from public.game_records g where g.user_id = u), 0)
      where s.user_id = u;
    end if;
    -- practice days (practice.days: day numbers since 1970, as the app counts them)
    dn := r.data->'practice.days';
    if jsonb_typeof(dn) = 'array' then
      for v in select * from jsonb_array_elements(dn) loop
        if jsonb_typeof(v) = 'number' then
          d := date '1970-01-01' + (v::text)::integer;
          if d <= today and d > date '2020-01-01' then insert into public.activity_days (user_id, day) values (u, d) on conflict do nothing; end if;
        end if;
      end loop;
    end if;
    -- lesson stages passed (prog.<lesson>: { stages: { name: percent } } — 80 % or more passed); counted, no XP (it is in the XP above)
    for k, v in select * from jsonb_each(case when jsonb_typeof(r.data) = 'object' then r.data else '{}'::jsonb end) where key like 'prog.%' loop
      if jsonb_typeof(v->'stages') = 'object' and exists (select 1 from jsonb_each(v->'stages') e where jsonb_typeof(e.value) = 'number' and (e.value::text)::numeric >= 80) then
        insert into public.xp_events (user_id, amount, source, ref, day) values (u, 0, 'lesson', left(substr(k, 6), 100) || ':legacy', today) on conflict do nothing;
      end if;
    end loop;
    update public.user_stats s set lessons = (select count(distinct split_part(e.ref, ':', 1)) from public.xp_events e where e.user_id = u and e.source in ('lesson', 'mastered')) where s.user_id = u;
    -- the streak from those days
    if exists (select 1 from public.activity_days a where a.user_id = u) then
      update public.user_stats s set last_day = q.last, cur_streak = q.cur, best_streak = q.best from (
        with t as (select a.day, a.day - (row_number() over (order by a.day))::integer as grp from public.activity_days a where a.user_id = u),
        isl as (select grp, count(*)::integer as n, max(day) as last from t group by grp)
        select (select max(last) from isl) as last, (select n from isl order by last desc limit 1) as cur, (select max(n) from isl) as best) q
      where s.user_id = u;
    end if;
    perform set_config('pd.xp_write', '1', true);
    update public.profiles p set xp = least((select s.xp from public.user_stats s where s.user_id = u), 2147483647)::integer, level = (select s.level from public.user_stats s where s.user_id = u) where p.id = u;
    perform set_config('pd.xp_write', '', true);
    -- medals earned by what came over, without notifications or XP (the XP is already in the total)
    insert into public.user_achievements (user_id, ach_id)
      select u, c.id from public.achievements c
      where c.metric not in ('week_champ', 'month_champ', 'top') and public.lb_ach_value(u, c.metric) >= c.goal
      on conflict do nothing;
  end loop;
  insert into public.server_config (key, value) values ('lb_legacy_done', now()::text) on conflict do nothing;
end $$;

-- ===================================================================== doors
do $$
declare f text;
begin
  foreach f in array array['lb_level(bigint)', 'lb_ensure(uuid)', 'lb_today(uuid)', 'lb_from(text)', 'lb_notify(uuid, text, uuid, jsonb, text, text)',
    'lb_award_xp(uuid, integer, text, text, date)', 'profiles_xp_guard()', 'lb_touch_day(uuid, date)', 'lb_cur_streak(public.user_stats)', 'lb_ach_value(uuid, text)',
    'lb_check_achievements(uuid)', 'lb_visible(uuid, uuid)', 'lb_friends(uuid)', 'lb_values(text, timestamptz, timestamptz, text, text, text)',
    'lb_ranked(uuid, text, text, text, text, text, text)', 'lb_close_periods()', 'lb_adopt_legacy(uuid)'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
  end loop;
  foreach f in array array['game_start(text, text, text, bigint, bigint)', 'game_finish(uuid, jsonb)', 'xp_claim(text, text, integer)', 'lb_set_prefs(jsonb)',
    'leaderboard(text, text, text, text, text, text, integer, integer)', 'leaderboard_me(text, text, text, text, text, text)', 'lb_profile(uuid)', 'lb_medals()',
    'lb_community()', 'challenge_send(uuid, uuid)', 'challenge_respond(bigint, boolean)', 'my_challenges()', 'share_achievement(text, text, text)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

-- the weeks, months and days close on their own as well (not only when someone opens a board)
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('lb-close-periods', '7 * * * *', 'select public.lb_close_periods()');
  end if;
exception when others then null;
end $$;

notify pgrst, 'reload schema';
