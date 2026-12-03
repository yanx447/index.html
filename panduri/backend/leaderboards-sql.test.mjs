import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
// Pass PGLITE_MODULE only when running outside a package that already provides @electric-sql/pglite.
const { PGlite } = await import(process.env.PGLITE_MODULE || '@electric-sql/pglite');

// Leaderboards, records, XP, streaks, medals and challenges (migration 202612030001_leaderboards.sql).
// The server counts everything; these checks play rounds through the same RPCs the app calls.
const A = '11111111-1111-1111-1111-111111111111', B = '22222222-2222-2222-2222-222222222222', C = '33333333-3333-3333-3333-333333333333';
const D = '44444444-4444-4444-4444-444444444444', OLD = '66666666-6666-6666-6666-666666666666';
const db = new PGlite();
async function as(user, sql, params) {
  await db.exec(`reset role; select set_config('test.uid', '${user}', false); set role authenticated;`);
  try { return (await db.query(sql, params)).rows; } finally { await db.exec(`reset role; select set_config('test.uid', '', false);`); }
}
const one = async sql => (await db.query(sql)).rows[0];
const migration = async f => db.exec(await readFile(new URL('supabase/migrations/' + f, import.meta.url), 'utf8'));
const rpc1 = async (user, sql) => Object.values((await as(user, sql))[0])[0];
const start = (u, g = 'rush', l = '1', d = 'normal', seed = 'null', ch = 'null') => rpc1(u, `select public.game_start('${g}', '${l}', '${d}', ${seed}, ${ch})`);
const finish = (u, id, r) => rpc1(u, `select public.game_finish('${id}', '${JSON.stringify(r)}'::jsonb)`);
const backdate = (id, sec) => db.exec(`update public.game_sessions set started_at = now() - interval '${sec} seconds' where id = '${id}'`);
const round = (o = {}) => Object.assign({ g: 'rush', l: '1', d: 'normal', score: 4000, acc: .8, stars: 2, maxCombo: 20, hits: 30, total: 40, mistakes: 10, dur: 60, lowHeard: false }, o);
async function play(u, o = {}, sec = 70) { const r = round(o); const id = await start(u, r.g, r.l, r.d, o.seed ?? 'null'); await backdate(id, sec); return { id, res: await finish(u, id, r) }; }

test('leaderboards: XP, records, ranks, streaks, medals, challenges — and what a member may not do', async () => {
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users(id uuid primary key, email text, phone text, raw_user_meta_data jsonb, email_confirmed_at timestamptz, phone_confirmed_at timestamptz, last_sign_in_at timestamptz, created_at timestamptz default now());
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema public, auth to authenticated;
    grant execute on function auth.uid() to authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
    alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
    insert into auth.users(id, email, email_confirmed_at) values ('${A}', 'a@x', now()), ('${B}', 'b@x', now()), ('${C}', 'c@x', now()), ('${D}', 'd@x', now()), ('${OLD}', 'old@x', now());`);
  await db.exec((await readFile(new URL('../source/supabase/schema.sql', import.meta.url), 'utf8')).replace(/create extension[^;]*;/gi, ''));
  await migration('202611080003_moderation.sql');
  await db.exec(`create schema storage;
    create table storage.buckets(id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
    create table storage.objects(id uuid primary key default gen_random_uuid(), bucket_id text, name text, owner uuid, metadata jsonb, created_at timestamptz default now());
    alter table storage.objects enable row level security;
    create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
    grant usage on schema storage to authenticated; grant select, insert, delete on storage.objects to authenticated; grant execute on function storage.foldername(text) to authenticated;`);
  await migration('202611090002_social.sql');
  // the community as the live server runs it: music-only feed, its guard and lists (the leaderboards patch them)
  for (const f of ['202611160001_community_profiles.sql', '202611190001_sima_check.sql', '202611240001_music_community.sql', '202611240002_community_media_quality.sql']) await migration(f);
  await db.exec(`insert into public.profiles(id, display_name, nickname) values ('${A}', 'ანა', 'ana'), ('${B}', 'ბექა', 'beka'), ('${C}', 'ცირა', 'cira'), ('${D}', 'დათო', 'dato'), ('${OLD}', 'ძველი', 'old')
      on conflict (id) do update set display_name = excluded.display_name, nickname = excluded.nickname;
    update public.profiles set xp = 900 where id = '${OLD}';`);
  // a member who played before this version: XP in the backup bigger than the profile's, game records, practice days, lesson stages
  const today = Math.round(Date.now() / 864e5 - .5);
  const legacy = { xp: 1370, 'games.best': { v: 1, map: { 'rush:1:normal': { best: 5200, acc: .91, stars: 3, combo: 28, plays: 7, first: Date.now() - 9e8, last: Date.now() - 8e8 }, 'rhythm:acharuli:easy': { best: 3000, acc: .8, stars: 2, combo: 12, plays: 3, first: 1, last: 2 }, 'bad key': { best: 1 } } },
    'games.hist': { v: 1, list: [] }, 'practice.days': [today - 9, today - 8, today - 7, today - 2, today - 1, today, 'x'], 'prog.lesson-1': { stages: { listen: 100, play: 85 } }, 'prog.lesson-2': { stages: { play: 40 } } };
  await db.query(`insert into public.progress(user_id, data) values ($1, $2)`, [OLD, JSON.stringify(legacy)]);

  for (let i = 0; i < 2; i++) await migration('202612030001_leaderboards.sql');   // twice: safe to run again, the old data comes over once

  // ---------- 15 · the old progress came over, nothing lost, nothing given twice
  let s = await one(`select * from public.user_stats where user_id = '${OLD}'`);
  assert.equal(+s.xp, 1370, 'the larger XP copy is kept'); assert.equal(s.level, 6);
  assert.equal((await one(`select xp, level from public.profiles where id = '${OLD}'`)).xp, 1370);
  assert.equal(s.games_played, 10); assert.equal(s.stars, 5); assert.equal(s.best_combo, 28); assert.equal(s.stages, 2); assert.equal(s.lessons, 1);
  assert.equal(s.best_streak, 3, 'the longest run of practice days'); assert.equal(s.cur_streak, 3);
  assert.equal((await one(`select count(*)::int n from public.xp_events where user_id = '${OLD}' and source = 'legacy'`)).n, 1);
  assert.ok((await as(OLD, `select ach_id from public.user_achievements`)).some(r => r.ach_id === 'first_game'));
  assert.equal((await one(`select count(*)::int n from public.game_records where user_id = '${OLD}'`)).n, 2, 'a malformed key is skipped');
  // the older app kept earning after the migration (only into the backup): the first visit of the new app brings it, capped
  await db.query(`update public.progress set data = jsonb_set(data, '{xp}', '1520') where user_id = $1`, [OLD]);
  await rpc1(OLD, `select public.lb_profile()`); await rpc1(OLD, `select public.lb_profile()`);
  assert.equal(+(await one(`select xp from public.user_stats where user_id = '${OLD}'`)).xp, 1520, 'the 150 XP the old app earned came over, once');
  await db.query(`insert into public.progress(user_id, data) values ($1, '{"xp": 999999}') on conflict (user_id) do update set data = excluded.data`, [D]);
  await rpc1(D, `select public.lb_profile()`);
  assert.equal(+(await one(`select xp from public.user_stats where user_id = '${D}'`)).xp, 500, 'an edited backup buys at most the cap (500 on the first day)');

  // ---------- 1 · XP after a round: correct notes + 5 a minute + 20 first star + 10 a star each; the profile follows
  let { id: r1, res } = await play(A, {}, 70);
  assert.equal(res.ok, true); assert.equal(res.xp, 30 + 5 + 20 + 20, '30 correct notes + 5 for a minute + 20 the first star + 10 × 2 stars');
  assert.equal(res.first, true); assert.equal(res.rank, 2, 'below the old member\'s 5200');
  s = await one(`select * from public.user_stats where user_id = '${A}'`);
  assert.equal(+s.xp, 75 + 10, 'round XP and the first_game medal'); assert.equal(s.games_played, 1); assert.equal(s.stars, 2);
  assert.equal((await one(`select xp, level from public.profiles where id = '${A}'`)).xp, 85);

  // ---------- 13 · the same result sent again: the first answer, no XP twice
  const again = await finish(A, r1, round());
  assert.equal(again.replay, true); assert.equal(+(await one(`select xp from public.user_stats where user_id = '${A}'`)).xp, 85);

  // ---------- 2 · a better round becomes the personal record; a worse one does not
  ({ res } = await play(A, { score: 6000, acc: .95, stars: 3, maxCombo: 35, hits: 38 }));
  assert.equal(res.improved, true); assert.equal(res.best, 6000); assert.equal(res.rank, 1); assert.equal(res.top1, true);
  ({ res } = await play(A, { score: 1000, acc: .5, stars: 1 }));
  assert.equal(res.improved, false); assert.equal(res.best, 6000);
  let rec = (await as(A, `select * from public.game_records where game = 'rush' and level = '1' and diff = 'normal'`))[0];
  assert.equal(rec.best_score, 6000); assert.equal(rec.attempts, 3); assert.equal(rec.last_score, 1000); assert.equal(rec.stars, 3); assert.equal(rec.best_combo, 35);

  // ---------- 12 · a client that claims more than a person can play is refused, and the refusal is kept
  ({ res } = await play(A, { score: 999999 }));
  assert.deepEqual([res.ok, res.reason], [false, 'out-of-range']);
  ({ res } = await play(A, { hits: 40, total: 40, dur: 3 }));
  assert.equal(res.reason, 'too-many-notes');
  let id = await start(A); res = await finish(A, id, round({ dur: 600 }));   // 600 s of play in a session opened a moment ago
  assert.equal(res.reason, 'longer-than-clock');
  id = await start(A, 'rush', '1', 'normal'); await backdate(id, 70); res = await finish(A, id, round({ l: '2' }));
  assert.equal(res.reason, 'task-mismatch');
  assert.equal((await one(`select count(*)::int n from public.game_sessions where user_id = '${A}' and status = 'rejected'`)).n, 4);
  // stars follow accuracy, whatever the client says
  ({ res } = await play(A, { l: '3', acc: .55, stars: 3 }));
  assert.equal(res.stars, 1);
  // the old way of writing XP straight into the profile no longer counts
  await as(A, `update public.profiles set xp = 999999, level = 99, last_seen = now() where id = '${A}'`);
  const pa = await one(`select xp, level, last_seen from public.profiles where id = '${A}'`);
  assert.notEqual(pa.xp, 999999); assert.ok(pa.last_seen, 'last_seen is still written');
  await assert.rejects(as(A, `insert into public.xp_events(user_id, amount, source, ref) values ('${A}', 5000, 'legacy', 'x')`));
  await assert.rejects(as(A, `update public.user_stats set xp = 999999 where user_id = '${A}'`));
  await assert.rejects(as(A, `select public.lb_award_xp('${A}', 5000, 'game', 'x', current_date)`), /permission denied/);
  // xp_claim: fixed amounts, once each, capped per day
  const xpA = +(await one(`select xp from public.user_stats where user_id = '${A}'`)).xp, lastEv = (await one(`select max(id)::int m from public.xp_events`)).m;
  let cl = await rpc1(A, `select public.xp_claim('lesson', 'lesson-1:play', 99999)`);
  assert.equal(cl.xp, 30, 'the server\'s amount, not the client\'s');
  cl = await rpc1(A, `select public.xp_claim('lesson', 'lesson-1:play', 30)`);
  assert.equal(cl.added, false, 'the same stage counts once');
  cl = await rpc1(A, `select public.xp_claim('practice', 's-1', 99999)`);
  assert.equal(cl.xp, 300, 'one practice session brings at most 300');
  await db.exec(`update public.xp_events set created_at = now() - interval '1 minute' where user_id = '${A}' and source = 'practice'`);
  cl = await rpc1(A, `select public.xp_claim('practice', 's-2', 99999)`);
  assert.equal(cl.xp, 300);
  await db.exec(`update public.xp_events set created_at = now() - interval '1 minute' where user_id = '${A}' and source = 'practice'`);
  cl = await rpc1(A, `select public.xp_claim('practice', 's-3', 99999)`);
  assert.equal(cl.xp, 0, 'at most 600 a day from practice');
  await assert.rejects(as(A, `select public.xp_claim('cheat', 'x', 100)`), /invalid-source/);
  const medalXP = +(await one(`select coalesce(sum(amount), 0)::int n from public.xp_events where user_id = '${A}' and source = 'achievement' and id > ${lastEv}`)).n;
  assert.equal(+(await one(`select xp from public.user_stats where user_id = '${A}'`)).xp, xpA + 30 + 600 + medalXP, 'the lesson, two practice sessions and the medals they opened');

  // ---------- 14 · one member cannot read or close another's rounds
  assert.equal((await as(B, `select count(*)::int n from public.game_sessions where user_id = '${A}'`))[0].n, 0);
  assert.equal((await as(B, `select count(*)::int n from public.xp_events where user_id = '${A}'`))[0].n, 0);
  assert.equal((await as(B, `select count(*)::int n from public.user_stats where user_id = '${A}'`))[0].n, 0);
  id = await start(A); await backdate(id, 70);
  await assert.rejects(finish(B, id, round()), /not-allowed/);
  const bLeak = await rpc1(B, `select public.lb_profile('${A}')`);
  assert.equal(bLeak.days, null, 'another member\'s practice days stay private'); assert.equal(bLeak.tz, null);
  assert.ok(!JSON.stringify(await as(B, `select * from public.leaderboard('xp')`)).includes('a@x'), 'no email on a board');

  // ---------- 3 · 4 · several members, and equal scores: the same place, the earlier one listed first
  await play(B, { score: 6000, acc: .95, stars: 3, maxCombo: 35, hits: 38 });
  await play(C, { score: 3000 });
  let board = await as(C, `select rank, user_id, value, me from public.leaderboard('game', 'all', 'all', 'rush', '1', 'normal')`);
  assert.deepEqual(board.map(r => [r.rank, r.user_id, +r.value]), [[1, A, 6000], [1, B, 6000], [3, OLD, 5200], [4, C, 3000]]);
  assert.equal(board.find(r => r.user_id === C).me, true);
  const meC = await rpc1(C, `select public.leaderboard_me('game', 'all', 'all', 'rush', '1', 'normal')`);
  assert.equal(meC.rank, 4); assert.equal(+meC.gap, 2200, 'how much the next one above has more'); assert.equal(meC.players, 4);
  board = await as(A, `select rank, user_id, value from public.leaderboard('xp')`);
  assert.equal(board[0].user_id, OLD); assert.ok(board.every((r, i) => i === 0 || +r.value <= +board[i - 1].value), 'sorted');
  // pages
  assert.equal((await as(A, `select * from public.leaderboard('xp', 'all', 'all', null, null, null, 2, 0)`)).length, 2);
  assert.equal((await as(A, `select * from public.leaderboard('xp', 'all', 'all', null, null, null, 2, 4)`)).length, 1, 'five members with XP: the third page has one');
  // a member who hides their records is not on the public board; friends still see them
  await as(B, `select public.lb_set_prefs('{"public": false}'::jsonb)`);
  assert.ok(!(await as(C, `select user_id from public.leaderboard('xp')`)).some(r => r.user_id === B));
  assert.equal((await rpc1(C, `select public.lb_profile('${B}')`)).visible, false);

  // ---------- 8 · friends: their own board; a challenge with the same task for both; the higher score wins
  await db.exec(`insert into public.friendships(a, b, requester, status, accepted_at) values ('${A}', '${B}', '${A}', 'accepted', now())`);
  board = await as(A, `select user_id from public.leaderboard('xp', 'all', 'friends')`);
  assert.deepEqual(new Set(board.map(r => r.user_id)), new Set([A, B]), 'the friends board: me and my friends, hidden or not');
  assert.equal((await rpc1(A, `select public.lb_profile('${B}')`)).visible, true);
  const sent = await play(A, { g: 'rush', l: '2', d: 'hard', score: 5000, seed: 777 });
  await assert.rejects(as(A, `select public.challenge_send('${C}', '${sent.id}')`), /not-friends/);
  const cid = await rpc1(A, `select public.challenge_send('${B}', '${sent.id}')`);
  assert.ok((await as(B, `select kind from public.notifications`)).some(n => n.kind === 'lb_challenge'), 'the friend is told');
  await rpc1(B, `select public.challenge_respond(${cid}, true)`);
  const cs = await start(B, 'memory', '9', 'x', 'null', cid);   // whatever is asked, the challenge's own task is played
  const csRow = await one(`select game, level, diff, seed from public.game_sessions where id = '${cs}'`);
  assert.deepEqual([csRow.game, csRow.level, csRow.diff, +csRow.seed], ['rush', '2', 'hard', 777]);
  await backdate(cs, 70);
  res = await finish(B, cs, round({ g: 'rush', l: '2', d: 'hard', score: 5500 }));
  assert.equal(res.ok, true);
  const chs = await rpc1(A, `select public.my_challenges()`);
  assert.deepEqual([chs[0].status, chs[0].won, chs[0].myScore, chs[0].theirScore], ['done', false, 5000, 5500]);
  assert.ok((await as(A, `select kind from public.notifications`)).some(n => n.kind === 'lb_challenge_done'));
  // a friend beat my record on the same task: I am told (unless I turned that kind off)
  assert.ok((await as(A, `select kind from public.notifications`)).some(n => n.kind === 'lb_passed'));
  await as(B, `select public.save_notify_settings('{"kinds": {"lb_passed": false}}'::jsonb)`);
  await play(A, { g: 'rush', l: '2', d: 'hard', score: 6500 });
  assert.ok(!(await as(B, `select kind from public.notifications`)).some(n => n.kind === 'lb_passed'), 'a kind switched off stays quiet');

  // ---------- 5 · streaks: the server's day; a gap ends the current run, the best one stays
  await db.exec(`delete from public.activity_days where user_id = '${D}'`);
  await play(D);
  s = await one(`select * from public.user_stats where user_id = '${D}'`);
  assert.equal(s.cur_streak, 1); assert.equal(s.best_streak, 1);
  await db.exec(`insert into public.activity_days(user_id, day) select '${D}', current_date - g from generate_series(10, 14) g;
    update public.user_stats set cur_streak = 0, best_streak = 0 where user_id = '${D}';
    select public.lb_touch_day('${D}', public.lb_today('${D}') - 1);`);
  s = await one(`select * from public.user_stats where user_id = '${D}'`);
  assert.equal(s.best_streak, 5, 'the old run of five days'); assert.equal(s.cur_streak, 2, 'yesterday and today');
  await db.exec(`update public.user_stats set last_day = public.lb_today('${D}') - 3 where user_id = '${D}'`);
  const ld = await rpc1(D, `select public.lb_profile()`);
  assert.equal(ld.streak, 0, 'a run that ended before yesterday is over'); assert.equal(ld.bestStreak, 5);
  // a round played offline two weeks ago and synced now is refused; one from an hour ago counts
  res = await finish(D, crypto.randomUUID(), round({ played_at: Date.now() - 15 * 864e5 })).catch(e => e);
  assert.match(String(res.message), /stale-round/);
  res = await finish(D, crypto.randomUUID(), round({ played_at: Date.now() - 3600e3 }));
  assert.equal(res.ok, true);

  // ---------- 9 · the week and the month close on their own; the champion is crowned; nothing is deleted
  await db.exec(`insert into public.xp_events(user_id, amount, source, ref, created_at) values
    ('${C}', 900, 'game', 'past-1', public.lb_from('week') - interval '2 days'), ('${D}', 400, 'game', 'past-2', public.lb_from('week') - interval '3 days'),
    ('${B}', 50, 'game', 'past-3', public.lb_from('month') - interval '3 days')`);
  await db.exec(`select public.lb_close_periods()`);
  const wk = (await db.query(`select user_id, rank, value from public.leaderboard_snapshots where kind = 'week' order by rank`)).rows;
  assert.equal(wk[0].user_id, C); assert.equal(+wk[0].value, 900);
  assert.ok((await as(C, `select ach_id from public.user_achievements`)).some(r => r.ach_id === 'week_champ'));
  assert.ok((await as(C, `select kind from public.notifications`)).some(n => n.kind === 'lb_champion'));
  await db.exec(`select public.lb_close_periods()`);
  assert.equal((await one(`select count(*)::int n from public.leaderboard_snapshots where kind = 'week'`)).n, wk.length, 'closed once');
  // the week's board only counts this week's XP; the old week's XP stays in all-time
  const wkBoard = await as(C, `select user_id, value from public.leaderboard('xp', 'week')`);
  assert.ok(!wkBoard.some(r => r.user_id === C && +r.value >= 900));
  assert.ok((await one(`select count(*)::int n from public.xp_events where ref = 'past-1'`)).n === 1);
  assert.ok((await one(`select count(*)::int n from public.leaderboard_snapshots where kind = 'day'`)).n > 0, 'the day\'s start is kept for a place\'s change');

  // ---------- 6 · the profile's numbers are the stats'
  const pr = await rpc1(A, `select public.lb_profile()`);
  s = await one(`select * from public.user_stats where user_id = '${A}'`);
  assert.equal(pr.xp, +s.xp); assert.equal(pr.games, s.games_played); assert.equal(pr.stars, s.stars); assert.equal(pr.ranks.xp > 0, true);
  assert.ok(pr.games_list.length >= 2 && pr.games_list.every(g => g.rank >= 1));
  const medals = await rpc1(A, `select public.lb_medals()`);
  assert.equal(medals.length, 24); assert.ok(medals.find(m => m.id === 'first_game').at);
  // featured medals: only ones the member has, at most three
  await as(A, `select public.lb_set_prefs('{"featured": ["first_game", "streak_100", "first_game"]}'::jsonb)`);
  assert.deepEqual((await one(`select featured from public.user_stats where user_id = '${A}'`)).featured, ['first_game']);
  // the community blocks answer
  const cm = await rpc1(A, `select public.lb_community()`);
  assert.ok(Array.isArray(cm.week) && Array.isArray(cm.records) && Array.isArray(cm.champions));

  // ---------- 7 · sharing a medal in the Community: the server writes the post from its own data; likes and comments work on it
  await assert.rejects(as(A, `insert into public.feed_posts(kind, caption, media_meta) values ('achievement', 'x', '{"ach": "top_1"}'::jsonb)`), /media-only/, 'nobody writes an achievement post by hand');
  await assert.rejects(as(A, `select public.share_achievement('medal', 'top_1', '')`), /not-yours/, 'only a medal one has');
  const postId = await rpc1(A, `select public.share_achievement('medal', 'first_game', 'ახალი მედალი')`);
  const post = await one(`select kind, author, media_meta from public.feed_posts where id = ${postId}`);
  assert.equal(post.kind, 'achievement'); assert.equal(post.author, A); assert.equal(post.media_meta.ach, 'first_game');
  await assert.rejects(as(A, `select public.share_achievement('medal', 'first_game', '')`), /already-shared/, 'one post per medal');
  const feedRows = await as(C, `select id, kind from public.feed('foryou', 20, null, null, null)`);
  assert.ok(feedRows.some(r => +r.id === +postId && r.kind === 'achievement'), 'the post is in the feed');
  await as(C, `select public.react_post(${postId}, 'heart')`);
  await as(C, `insert into public.feed_comments(post_id, body) values (${postId}, 'ყოჩაღ!')`);
  const counts = await one(`select reactions, comments from public.feed_posts where id = ${postId}`);
  assert.equal(counts.reactions, 1); assert.equal(counts.comments, 1);
  const recShare = await rpc1(A, `select public.share_achievement('record', 'rush:1:normal', 'რეკორდი')`);
  assert.equal((await one(`select media_meta from public.feed_posts where id = ${recShare}`)).media_meta.best, 6000, 'the server\'s own best score');
  await rpc1(A, `select public.share_achievement('medal', 'first_record', '')`);
  await assert.rejects(as(A, `select public.share_achievement('medal', 'first_lesson', '')`), /slow-down/, 'three shares a day');

  // ---------- 17 · many members: a board still answers quickly
  await db.exec(`insert into auth.users(id, email) select gen_random_uuid(), 'u' || g || '@x' from generate_series(1, 5000) g;
    insert into public.profiles(id, display_name) select id, 'u' from auth.users where email like 'u%@x' on conflict (id) do nothing;
    insert into public.user_stats(user_id, xp, level, xp_at) select id, (random() * 50000)::int, 1, now() - random() * interval '30 days' from auth.users where email like 'u%@x';`);
  let t0 = performance.now();
  board = await as(A, `select rank, value from public.leaderboard('xp', 'all', 'all', null, null, null, 100, 0)`);
  const ms = performance.now() - t0;
  assert.equal(board.length, 100); assert.ok(board.every((r, i) => i === 0 || +r.value <= +board[i - 1].value));
  t0 = performance.now();
  const meBig = await rpc1(A, `select public.leaderboard_me('overall')`);
  const ms2 = performance.now() - t0;
  assert.ok(meBig.players > 5000);
  console.log(`  5000+ members: xp board ${Math.round(ms)} ms, my overall place ${Math.round(ms2)} ms (#${meBig.rank} of ${meBig.players})`);
});
