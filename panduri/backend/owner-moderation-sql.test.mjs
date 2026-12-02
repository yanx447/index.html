import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
// Pass PGLITE_MODULE only when running outside a package that already provides @electric-sql/pglite.
const { PGlite } = await import(process.env.PGLITE_MODULE || '@electric-sql/pglite');

// The owner's decision (2026-12-02): a member deletes only their own video and comment; someone else's only the owner —
// not the video's author, not another admin. Reports: anyone may report a video or a comment, only the owner reads and
// resolves them, and each new one reaches the owner as Sima's notification.
// migrations 202612020001_feed_delete_owner.sql and 202612020002_comments_reports_owner.sql
const A = '11111111-1111-1111-1111-111111111111', B = '22222222-2222-2222-2222-222222222222', ADMIN = '55555555-5555-5555-5555-555555555555';
const OWNER = 'e6556e81-5688-4559-afd4-37d948b36adb';   // the account pinned in lesson_owner() and report_notify_owner()
const db = new PGlite();
async function as(user, sql) {
  await db.exec(`reset role; select set_config('test.uid', '${user}', false); set role authenticated;`);
  try { return (await db.query(sql)).rows; } finally { await db.exec(`reset role; select set_config('test.uid', '', false);`); }
}
const refused = (user, sql, pattern) => assert.rejects(as(user, sql), pattern);
const one = async sql => (await db.query(sql)).rows[0];
const migration = async f => db.exec(await readFile(new URL('supabase/migrations/' + f, import.meta.url), 'utf8'));

test('deleting videos and comments, and the reports, belong to the owner', async () => {
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users(id uuid primary key, email text, phone text, raw_user_meta_data jsonb, email_confirmed_at timestamptz, phone_confirmed_at timestamptz, last_sign_in_at timestamptz, created_at timestamptz default now());
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema public, auth to authenticated;
    grant execute on function auth.uid() to authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
    alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
    insert into auth.users(id, email, email_confirmed_at) values ('${A}', 'a@x', now()), ('${B}', 'b@x', now()), ('${OWNER}', 'OWNER_EMAIL', now()), ('${ADMIN}', 'admin@x', now());`);
  await db.exec((await readFile(new URL('../source/supabase/schema.sql', import.meta.url), 'utf8')).replace(/create extension[^;]*;/gi, ''));
  await migration('202611080003_moderation.sql');
  await db.exec(`insert into public.profiles(id, display_name, role) values ('${A}', 'ანა', 'user'), ('${B}', 'ბექა', 'user'), ('${OWNER}', 'Owner', 'admin'), ('${ADMIN}', 'Admin', 'admin')
      on conflict (id) do update set display_name = excluded.display_name, role = excluded.role;
    create schema storage;
    create table storage.buckets(id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
    create table storage.objects(id uuid primary key default gen_random_uuid(), bucket_id text, name text, owner uuid, created_at timestamptz default now());
    alter table storage.objects enable row level security;
    create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
    grant usage on schema storage to authenticated; grant select, insert, delete on storage.objects to authenticated; grant execute on function storage.foldername(text) to authenticated;`);
  await migration('202611090002_social.sql');
  for (let i = 0; i < 2; i++) { await migration('202612020001_feed_delete_owner.sql'); await migration('202612020002_comments_reports_owner.sql'); }   // twice: safe to run again
  assert.equal(await one(`select count(*)::int as n from pg_policies where tablename = 'feed_comments' and cmd = 'DELETE'`).then(r => r.n), 1);
  await db.exec(`insert into public.notify_settings(user_id, lang) values ('${OWNER}', 'ka')`);

  const post = async who => (await as(who, `insert into public.feed_posts(kind, caption) values ('text', 'პოსტი') returning id`))[0].id;
  const comment = async (who, p) => (await as(who, `insert into public.feed_comments(post_id, body) values (${p}, 'კომენტარი') returning id`))[0].id;
  const gone = async (table, id) => !(await one(`select 1 as x from public.${table} where id = ${id}`));
  const del = (who, table, id) => as(who, `delete from public.${table} where id = ${id} returning id`);

  // comments: the video's author can no longer delete someone else's comment, nor can an admin; the comment's author and the owner can
  const vid = await post(A);
  const c1 = await comment(B, vid), c2 = await comment(B, vid), c3 = await comment(A, vid);
  // members read comments again (the read policy no longer calls blocked_between(), which members may not call)
  assert.deepEqual((await as(B, `select id from public.feed_comments where post_id = ${vid} order by id`)).map(r => r.id), [c1, c2, c3]);
  await as(A, `insert into public.blocks(blocked) values ('${B}')`);
  assert.deepEqual((await as(A, `select id from public.feed_comments where post_id = ${vid} order by id`)).map(r => r.id), [c3], 'a blocked member\'s comments stay hidden');
  await as(A, `delete from public.blocks where blocked = '${B}'`);
  assert.deepEqual(await del(A, 'feed_comments', c1), [], 'the video\'s author does not delete another member\'s comment');
  assert.deepEqual(await del(ADMIN, 'feed_comments', c1), [], 'an admin who is not the owner does not either');
  assert.equal(await gone('feed_comments', c1), false);
  assert.equal((await del(B, 'feed_comments', c1)).length, 1, 'the comment\'s author deletes it');
  assert.equal((await del(OWNER, 'feed_comments', c2)).length, 1, 'the owner deletes anyone\'s comment');
  assert.equal((await del(A, 'feed_comments', c3)).length, 1, 'a member deletes their own comment under their own video');

  // videos: only the author or the owner
  const v2 = await post(B), v3 = await post(B);
  assert.deepEqual(await del(A, 'feed_posts', v2), []);
  assert.deepEqual(await del(ADMIN, 'feed_posts', v2), [], 'an admin who is not the owner does not delete someone else\'s video');
  assert.equal((await del(B, 'feed_posts', v2)).length, 1);
  assert.equal((await del(OWNER, 'feed_posts', v3)).length, 1);

  // reports: a member reports a video and a comment; the owner hears of each, in the owner's language, and opens the list
  const v4 = await post(A), c4 = await comment(A, v4);
  await as(B, `select public.report_content('feed', '${v4}', 'spam')`);
  await as(B, `select public.report_content('comment', '${c4}', 'abuse')`);
  await refused(A, `select public.report_content('feed', '${v4}', 'spam')`, /own-content/);
  const notes = (await db.query(`select kind, actor, params, title, body, go, tag from public.notifications where user_id = '${OWNER}' and kind = 'report' order by id`)).rows;
  assert.deepEqual(notes.map(n => [n.actor, n.params, n.go, n.tag]), [
    [B, { k: 'feed', r: 'spam' }, 'community:reports', 'report:feed:' + v4],
    [B, { k: 'comment', r: 'abuse' }, 'community:reports', 'report:comment:' + c4]]);
  assert.equal(notes[0].title, 'სიმა · ახალი საჩივარი');
  assert.equal(notes[0].body, 'გაასაჩივრეს: ვიდეო — სპამი ან თაღლითობა. ნახე და გადაწყვიტე.');
  assert.equal(notes[1].body, 'გაასაჩივრეს: კომენტარი — შეურაცხყოფა ან მუქარა. ნახე და გადაწყვიტე.');
  assert.equal(await one(`select count(*)::int as n from public.notifications where kind = 'report' and user_id <> '${OWNER}'`).then(r => r.n), 0, 'nobody else is told');
  await db.exec(`update public.notify_settings set lang = 'en' where user_id = '${OWNER}'`);
  await as(OWNER, `select public.report_content('user', '${A}', 'other')`);
  assert.equal((await one(`select body from public.notifications where user_id = '${OWNER}' and tag = 'report:user:${A}'`)), undefined, 'the owner\'s own report tells nobody');
  const v5 = await post(A); await as(B, `select public.report_content('feed', '${v5}', 'danger')`);
  assert.equal((await one(`select body from public.notifications where tag = 'report:feed:${v5}'`)).body, 'Reported: Video — Something dangerous. Take a look and decide.');

  // only the owner reads and resolves them
  await refused(ADMIN, `select * from public.admin_open_reports()`, /not-allowed/);
  await refused(A, `select * from public.admin_open_reports()`, /not-allowed/);
  assert.deepEqual(await as(ADMIN, `select id from public.reports`), [], 'an admin reads no reports straight from the table');
  const open = await as(OWNER, `select kind, item_id, reason from public.admin_open_reports()`);
  assert.deepEqual(open.map(r => r.kind + ':' + r.reason), ['feed:spam', 'comment:abuse', 'user:other', 'feed:danger']);
  const rid = async (kind, item) => (await one(`select id from public.reports where kind = '${kind}' and item_id = '${item}'`)).id;
  await refused(ADMIN, `select public.admin_resolve_report(${await rid('comment', c4)}, 'remove')`, /not-allowed/);
  assert.equal(await gone('feed_comments', c4), false);
  await as(OWNER, `select public.admin_resolve_report(${await rid('comment', c4)}, 'remove')`);
  assert.equal(await gone('feed_comments', c4), true, 'the owner removes the reported comment');
  await as(OWNER, `select public.admin_resolve_report(${await rid('feed', v4)}, 'dismiss')`);
  assert.equal(await gone('feed_posts', v4), false, 'a dismissed report leaves the video');
  assert.deepEqual((await as(OWNER, `select kind from public.admin_open_reports()`)).map(r => r.kind), ['user', 'feed']);
});
