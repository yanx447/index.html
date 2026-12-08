// The calls the server keeps: one row per call from the same signals the app already sends, the ring and the missed
// call as notifications, a decline from the lock screen, each side's own history, and nothing for a stranger.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const { PGlite } = await import(process.env.PGLITE_MODULE || '@electric-sql/pglite');

const A = '11111111-1111-1111-1111-111111111111', B = '22222222-2222-2222-2222-222222222222', C = '33333333-3333-3333-3333-333333333333';
const CONV = '66666666-6666-6666-6666-666666666666', GROUP = '77777777-7777-7777-7777-777777777777';
const db = new PGlite();
const migration = async f => db.exec(await readFile(new URL('supabase/migrations/' + f, import.meta.url), 'utf8'));
async function as(user, sql) {
  await db.exec(`reset role; select set_config('test.uid', '${user || ''}', false); set role ${user ? 'authenticated' : 'anon'};`);
  try { return (await db.query(sql)).rows; } finally { await db.exec(`reset role; select set_config('test.uid', '', false);`); }
}
const one = async sql => (await db.query(sql)).rows[0];
const call = id => one(`select * from public.calls where id = '${id}'`);
const signal = (u, kind, payload) => as(u, `insert into public.call_signals(conversation_id, kind, payload) values ('${CONV}', '${kind}', '${JSON.stringify(payload)}'::jsonb)`);
const notes = async (u, kind) => (await db.query(`select * from public.notifications where user_id = '${u}' and kind = '${kind}' order by id`)).rows;

test('calls: history, ring, missed, decline, isolation, no duplicates', async () => {
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users(id uuid primary key, email text, phone text, raw_user_meta_data jsonb, email_confirmed_at timestamptz, phone_confirmed_at timestamptz, last_sign_in_at timestamptz, created_at timestamptz default now());
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema public, auth to anon, authenticated;
    grant execute on function auth.uid() to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
    alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
    insert into auth.users(id, email, email_confirmed_at) values ('${A}', 'a@x', now()), ('${B}', 'b@x', now()), ('${C}', 'c@x', now());`);
  await db.exec((await readFile(new URL('../source/supabase/schema.sql', import.meta.url), 'utf8')).replace(/create extension[^;]*;/gi, ''));
  await migration('202611080003_moderation.sql');
  await db.exec(`create schema storage;
    create table storage.buckets(id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
    create table storage.objects(id uuid primary key default gen_random_uuid(), bucket_id text, name text, owner uuid, created_at timestamptz default now());
    alter table storage.objects enable row level security;
    create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
    grant usage on schema storage to authenticated; grant select, insert, delete on storage.objects to authenticated; grant execute on function storage.foldername(text) to authenticated;`);
  await migration('202611090002_social.sql');
  await migration('202611180001_messenger.sql');
  for (let i = 0; i < 2; i++) await migration('202612070001_calls.sql');   // twice: safe to run again
  await db.exec(`insert into public.profiles(id, display_name, role) values ('${A}', 'ანა', 'user'), ('${B}', 'ბექა', 'user'), ('${C}', 'ცირა', 'user')
      on conflict (id) do update set display_name = excluded.display_name;
    insert into public.friendships(a, b, requester, status, accepted_at) values ('${A}', '${B}', '${A}', 'accepted', now());
    insert into public.conversations(id, a, b) values ('${CONV}', '${A}', '${B}');
    insert into public.conversation_members(conversation_id, user_id) values ('${CONV}', '${A}'), ('${CONV}', '${B}') on conflict do nothing;`);

  // 1 · an answered audio call, then hung up: one row, the ring is read, the duration counts from the connection
  await signal(A, 'ring', { call: 'call-0001', name: 'ანა', video: false });
  await signal(A, 'ring', { call: 'call-0001', name: 'ანა', video: false });   // a retry: still one call, one ring
  assert.equal((await one(`select count(*)::int n from public.calls`)).n, 1);
  let rings = await notes(B, 'call');
  assert.equal(rings.length, 1);
  assert.equal(rings[0].title, 'ანა');
  assert.match(rings[0].body, /აუდიოზარი/);
  assert.equal(rings[0].params.call, 'call-0001');
  assert.ok(rings[0].params.tk && rings[0].params.tk.length >= 32);
  assert.equal(rings[0].tag, 'call:call-0001');
  assert.equal((await notes(A, 'call')).length, 0, 'the caller is not rung');
  await signal(A, 'offer', { call: 'call-0001', type: 'offer', sdp: 'x' });
  await signal(B, 'answer', { call: 'call-0001', type: 'answer', sdp: 'y' });
  let c = await call('call-0001');
  assert.equal(c.status, 'answered');
  assert.ok((await notes(B, 'call'))[0].read_at, 'answered: the ring is no longer unread');
  await as(B, `select public.call_connected('call-0001')`);
  await db.exec(`update public.calls set connected_at = now() - interval '755 seconds' where id = 'call-0001'`);   // 12 min 35 s ago
  await signal(B, 'end', { call: 'call-0001' });
  c = await call('call-0001');
  assert.equal(c.status, 'ended');
  assert.ok(Math.abs(c.duration_s - 755) <= 2, 'duration from the connection: ' + c.duration_s);
  await signal(A, 'end', { call: 'call-0001' });   // the other side's end too: nothing changes
  assert.equal((await call('call-0001')).ended_by, B);
  assert.equal((await notes(B, 'call_missed')).length, 0);

  // 2 · the caller gives up: cancelled for the caller, a missed call for the callee
  await signal(A, 'ring', { call: 'call-0002', video: true });
  await signal(A, 'end', { call: 'call-0002' });
  assert.equal((await call('call-0002')).status, 'cancelled');
  let missed = await notes(B, 'call_missed');
  assert.equal(missed.length, 1);
  assert.match(missed[0].body, /გამოტოვებული ვიდეოზარი/);
  assert.equal(missed[0].go.split(':').slice(0, 3).join(':'), 'community:c:' + CONV);

  // 3 · no answer (the app says timeout) → missed; two missed calls collapse into one notification that counts them
  await signal(A, 'ring', { call: 'call-0003', video: false });
  await signal(A, 'end', { call: 'call-0003', reason: 'timeout' });
  assert.equal((await call('call-0003')).status, 'missed');
  missed = await notes(B, 'call_missed');
  assert.equal(missed.length, 1);
  assert.equal(missed[0].params.more, 1);

  // 4 · the callee declines in the app (old apps send 'busy' without a reason) / is busy in another call
  await signal(A, 'ring', { call: 'call-0004' });
  await signal(B, 'busy', { call: 'call-0004' });
  assert.equal((await call('call-0004')).status, 'declined');
  await signal(A, 'ring', { call: 'call-0005' });
  await signal(B, 'busy', { call: 'call-0005', reason: 'busy' });
  assert.equal((await call('call-0005')).status, 'busy');

  // 5 · the lock screen declines with the token, without a session; a wrong token does nothing
  await signal(A, 'ring', { call: 'call-0006', video: true });
  const tk = (await notes(B, 'call')).at(-1).params.tk;
  assert.equal((await as(null, `select public.call_decline('call-0006', '${'x'.repeat(64)}') ok`))[0].ok, false);
  assert.equal((await call('call-0006')).status, 'ringing');
  assert.equal((await as(null, `select public.call_decline('call-0006', '${tk}') ok`))[0].ok, true);
  assert.equal((await call('call-0006')).status, 'declined');
  assert.equal((await one(`select count(*)::int n from public.call_signals where payload->>'call' = 'call-0006' and kind = 'busy' and sender = '${B}'`)).n, 1, 'the caller hears busy');
  await assert.rejects(as(null, `select * from public.call_tokens`), /permission denied/);
  await assert.rejects(as(B, `select * from public.call_tokens`), /permission denied/);

  // 6 · a ring nobody ends (the caller's app was closed) is missed after 70 s; a connected call that went silent ends at its last sign
  await signal(A, 'ring', { call: 'call-0007' });
  await db.exec(`update public.calls set created_at = now() - interval '2 minutes' where id = 'call-0007'`);
  await signal(A, 'ring', { call: 'call-0008' });
  await signal(B, 'answer', { call: 'call-0008', type: 'answer', sdp: 'y' });
  await as(A, `select public.call_connected('call-0008')`);
  await db.exec(`update public.calls set connected_at = now() - interval '10 minutes', alive_at = now() - interval '4 minutes' where id = 'call-0008'`);
  await db.exec(`select public.call_sweep()`);
  assert.equal((await call('call-0007')).status, 'missed');
  c = await call('call-0008');
  assert.equal(c.status, 'ended'); assert.equal(c.end_reason, 'lost');
  assert.ok(Math.abs(c.duration_s - 360) <= 2, 'up to its last sign of life: ' + c.duration_s);
  await signal(A, 'end', { call: 'call-0008' });   // an old app's real end comes later: it corrects the guess
  c = await call('call-0008');
  assert.equal(c.end_reason, 'end'); assert.ok(c.duration_s >= 598);

  // 7 · each side sees its own history; a stranger sees nothing and can do nothing
  assert.equal((await as(A, `select count(*)::int n from public.calls`))[0].n, 8);
  assert.equal((await as(C, `select count(*)::int n from public.calls`))[0].n, 0);
  assert.equal((await as(C, `select count(*)::int n from public.my_calls()`))[0].n, 0);
  await assert.rejects(as(C, `select public.call_connected('call-0001')`), /denied/);
  await assert.rejects(as(A, `insert into public.calls(id, conversation_id, caller, callee) values ('fake-0001', '${CONV}', '${A}', '${B}')`), /permission denied|row-level/);
  await assert.rejects(as(A, `update public.calls set duration_s = 99999 where id = 'call-0001'`), /permission denied/);
  const mine = await as(B, `select * from public.my_calls()`);
  assert.equal(mine.length, 8);
  assert.equal(mine.find(r => r.id === 'call-0001').outgoing, false);
  assert.equal(mine[0].other_name, 'ანა');
  await as(B, `select public.call_hide(array['call-0001'])`);
  assert.equal((await as(B, `select count(*)::int n from public.calls`))[0].n, 7, 'gone from my history');
  assert.equal((await as(A, `select count(*)::int n from public.calls`))[0].n, 8, 'the other side keeps it');
  // a stranger's forged ring into someone else's chat is refused by the signal's own rules and makes no call
  await assert.rejects(as(C, `insert into public.call_signals(conversation_id, kind, payload) values ('${CONV}', 'ring', '{"call":"evil-0001"}')`), /row-level|permission/);
  assert.equal(await call('evil-0001'), undefined);
  // a ring that belongs to someone else's call id cannot end that call from another conversation
  await db.exec(`insert into public.conversations(id, a, b, group_name) values ('${GROUP}', '${A}', '${C}', 'g')`);
  await db.exec(`insert into public.call_signals(conversation_id, sender, kind, payload) values ('${GROUP}', '${C}', 'end', '{"call":"call-0002"}')`);
  assert.equal((await call('call-0002')).ended_by, A);

  // 8 · blocked: the ring does not reach the person who blocked
  await db.exec(`insert into public.blocks(blocker, blocked) values ('${B}', '${A}')`);
  const before = (await notes(B, 'call')).length;
  await db.exec(`insert into public.call_signals(conversation_id, sender, kind, payload) values ('${CONV}', '${A}', 'ring', '{"call":"call-0009"}')`);
  assert.equal((await notes(B, 'call')).length, before);
  await db.exec(`delete from public.blocks`);

  // 9 · chat mute for a while, and back
  const muted = (await as(B, `select public.chat_mute('${CONV}', 15) s`))[0].s;
  assert.equal(muted.muted, true); assert.ok(muted.muted_until);
  assert.equal((await one(`select public.chat_notify_allowed('${CONV}', '${B}') ok`)).ok, false);
  await db.exec(`update public.chat_preferences set muted_until = now() - interval '1 second' where user_id = '${B}'`);
  assert.equal((await one(`select public.chat_notify_allowed('${CONV}', '${B}') ok`)).ok, true);
  await db.exec(`select public.call_sweep()`);
  assert.equal((await one(`select muted from public.chat_preferences where user_id = '${B}' and conversation_id = '${CONV}'`)).muted, false);
  await assert.rejects(as(C, `select public.chat_mute('${CONV}', 15)`), /denied/);
  await assert.rejects(as(B, `select public.chat_mute('${CONV}', 7)`), /invalid-duration/);

  // 10 · a VoIP device can be registered; one notification deleted, the rest stay
  await as(B, `select public.push_register('voip', '${'ab'.repeat(32)}', null, null, 'ka', 'App · iPhone')`);
  assert.equal((await one(`select kind from public.push_devices where user_id = '${B}'`)).kind, 'voip');
  const ids = (await notes(B, 'call_missed')).map(n => n.id);
  const total = (await one(`select count(*)::int n from public.notifications where user_id = '${B}'`)).n;
  await as(B, `select public.notifications_delete(array[${ids[0]}]::bigint[])`);
  assert.equal((await one(`select count(*)::int n from public.notifications where user_id = '${B}'`)).n, total - 1);
  await as(C, `select public.notifications_delete(array(select id from public.notifications))`);   // a stranger deletes nothing
  assert.equal((await one(`select count(*)::int n from public.notifications where user_id = '${B}'`)).n, total - 1);
});
