import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
// Pass PGLITE_MODULE only when running outside a package that already provides @electric-sql/pglite.
const { PGlite } = await import(process.env.PGLITE_MODULE || '@electric-sql/pglite');

// The owner's request (2026-12-09): everyone sees the admin's badge, and nobody else can pass for the admin by name.
// migration 202612090001_admin_badge.sql
const A = '11111111-1111-1111-1111-111111111111', B = '22222222-2222-2222-2222-222222222222', C = '33333333-3333-3333-3333-333333333333', D = '44444444-4444-4444-4444-444444444444';
const OWNER = 'e6556e81-5688-4559-afd4-37d948b36adb';
const db = new PGlite();
async function as(user, sql, role = 'authenticated') {
  await db.exec(`reset role; select set_config('test.uid', '${user}', false); set role ${role};`);
  try { return (await db.query(sql)).rows; } finally { await db.exec(`reset role; select set_config('test.uid', '', false);`); }
}
const one = async sql => (await db.query(sql)).rows[0];
const migration = async f => db.exec(await readFile(new URL('supabase/migrations/' + f, import.meta.url), 'utf8'));

test('the admin badge and reserved names', async () => {
  await db.exec(`create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users(id uuid primary key, email text, phone text, raw_user_meta_data jsonb, email_confirmed_at timestamptz, phone_confirmed_at timestamptz, last_sign_in_at timestamptz, created_at timestamptz default now());
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema public, auth to anon, authenticated;
    grant execute on function auth.uid() to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on functions to anon, authenticated, service_role;`);
  await db.exec((await readFile(new URL('../source/supabase/schema.sql', import.meta.url), 'utf8')).replace(/create extension[^;]*;/gi, ''));
  await db.exec(`insert into auth.users(id, email, email_confirmed_at) values ('${A}', 'a@x', now()), ('${OWNER}', 'OWNER_EMAIL', now());
    alter table public.profiles add column if not exists nickname text;
    revoke update on public.profiles from authenticated; grant update (display_name, nickname) on public.profiles to authenticated;   -- as live: no UPDATE right on role
    update public.profiles set display_name = 'ანა' where id = '${A}';
    update public.profiles set display_name = 'nukri', nickname = 'yanx', role = 'admin' where id = '${OWNER}';`);
  for (let i = 0; i < 2; i++) await migration('202612090001_admin_badge.sql');   // twice: safe to run again

  // everyone, signed in or not, learns who the admin is — the id only
  const ids = rows => rows.map(r => r.id + ':' + r.badge);
  assert.deepEqual(ids(await as(A, `select * from public.staff_badges()`)), [OWNER + ':owner']);
  assert.deepEqual(ids(await as('', `select * from public.staff_badges()`, 'anon')), [OWNER + ':owner']);
  // an admin the owner appoints is 'admin', not the founder
  await db.exec(`insert into auth.users(id, email) values ('${D}', 'd@x'); update public.profiles set role = 'admin' where id = '${D}';`);
  assert.deepEqual(ids(await as(A, `select * from public.staff_badges() order by badge`)).sort(), [D + ':admin', OWNER + ':owner'].sort());
  await db.exec(`update public.profiles set role = 'user' where id = '${D}'`);
  assert.deepEqual(Object.keys(await one(`select * from public.staff_badges()`)).sort(), ['badge', 'id'], 'no email, no name');

  // a member cannot make themselves admin
  await assert.rejects(as(A, `update public.profiles set role = 'admin' where id = '${A}'`), /permission denied/);
  await assert.rejects(as(A, `select public.admin_set_role('${A}', 'admin')`), /not allowed/);

  // reserved names
  const bad = ['Admin', 'ადმინი', 'ადმინისტრატორი', 'админ', 'a.d.m.i.n', '4dm1n', 'Panduri', 'FANDURI official', 'ფანდური', 'Moderator', 'super_admin'];
  const ok = ['Malkhaz official', 'Panduri lover', 'გიორგი', 'ფანდურის მოყვარული', 'fanduri_gio'];
  for (const n of bad) assert.equal((await one(`select public.reserved_name($$${n}$$) as r`)).r, true, n);
  for (const n of ok) assert.equal((await one(`select public.reserved_name($$${n}$$) as r`)).r, false, n);
  for (const n of ['Admin', 'ფანდური']) await assert.rejects(as(A, `update public.profiles set display_name = '${n}' where id = '${A}'`), /name-reserved/, n);
  await assert.rejects(as(A, `update public.profiles set nickname = 'admin_ana' where id = '${A}'`), /name-reserved/);
  await as(A, `update public.profiles set display_name = 'ანა ბერიძე', nickname = 'ana' where id = '${A}'`);
  assert.equal((await one(`select display_name from public.profiles where id = '${A}'`)).display_name, 'ანა ბერიძე');

  // the admin keeps any name
  await as(OWNER, `update public.profiles set display_name = 'PANDURI Admin' where id = '${OWNER}'`);
  assert.equal((await one(`select display_name from public.profiles where id = '${OWNER}'`)).display_name, 'PANDURI Admin');

  // a new account with a reserved name signs up all the same, without the name
  await db.exec(`insert into auth.users(id, email, raw_user_meta_data) values ('${B}', 'b@x', '{"display_name":"Admin"}'), ('${C}', 'c@x', '{"full_name":"Malkhaz official"}')`);
  assert.equal((await one(`select display_name from public.profiles where id = '${B}'`)).display_name, '');
  assert.equal((await one(`select display_name from public.profiles where id = '${C}'`)).display_name, 'Malkhaz official');

  // a name chosen before the rule stays, and other updates of that row go through
  await db.exec(`alter table public.profiles disable trigger profiles_reserved_names; update public.profiles set display_name = 'Old admin' where id = '${C}'; alter table public.profiles enable trigger profiles_reserved_names;`);
  await as(C, `update public.profiles set nickname = 'malkhaz' where id = '${C}'`);
  assert.equal((await one(`select display_name, nickname from public.profiles where id = '${C}'`)).nickname, 'malkhaz');
});
