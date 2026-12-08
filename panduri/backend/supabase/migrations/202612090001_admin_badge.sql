-- The admin's badge (owner's request, 2026-12-09): everyone sees which account is the app's admin.
-- staff_badges(): the ids of the accounts whose role is 'admin' (only the owner sets a role, through admin_set_role;
-- members have no UPDATE right on profiles.role); 'owner' for the founder's account, the one lesson_owner() pins. No email, no name: the app already shows the name and puts the
-- badge next to it. Readable by everyone, signed in or not, because the feed and the profiles are.
-- Reserved names: a member cannot call themselves „Admin", „ადმინი", „Moderator" or „Panduri" and pass for the admin.
-- Names chosen before this migration stay as they are; the rule applies when a name is set or changed.
-- Safe to run again.

create or replace function public.staff_badges()
returns table(id uuid, badge text)
language sql stable security definer set search_path = public as $$
  select p.id, case when p.id = 'e6556e81-5688-4559-afd4-37d948b36adb'::uuid then 'owner' else 'admin' end
  from public.profiles p where p.role = 'admin';
$$;
revoke all on function public.staff_badges() from public;
grant execute on function public.staff_badges() to anon, authenticated;

-- true for a name that claims the app's staff: admin or moderator in any of the app's scripts (also 4dm1n, a.d.m.i.n),
-- or the app's own name alone („Panduri", „Fanduri official", „ფანდური")
create or replace function public.reserved_name(name text)
returns boolean
language sql immutable set search_path = public as $$
  with s as (select translate(regexp_replace(lower(coalesce(name, '')), '[^a-z0-9а-яёіїєґა-ჰ]', '', 'g'), '013457', 'oieast') as v)
  select v ~ '(admin|админ|адмін|ადმინ|moderator|модератор|მოდერატორ)'
      or v ~ '^(panduri|fanduri|пандури|фандури|ფანდური)(official|team|support|app|ოფიციალური|გუნდი)?$'
  from s;
$$;
grant execute on function public.reserved_name(text) to anon, authenticated;

create or replace function public.profiles_reserved_names()
returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then   -- a new account (its name comes from the sign-up form or the provider): drop a reserved one, never fail the sign-up
    if public.reserved_name(new.display_name) then new.display_name := ''; end if;
    if public.reserved_name(new.nickname) then new.nickname := null; end if;
    return new;
  end if;
  if old.role = 'admin' then return new; end if;   -- the admin may call themselves what they like
  if new.display_name is distinct from old.display_name and public.reserved_name(new.display_name) then raise exception 'name-reserved'; end if;
  if new.nickname is distinct from old.nickname and public.reserved_name(new.nickname) then raise exception 'name-reserved'; end if;
  return new;
end $$;
drop trigger if exists profiles_reserved_names on public.profiles;
create trigger profiles_reserved_names before insert or update of display_name, nickname on public.profiles
  for each row execute function public.profiles_reserved_names();
