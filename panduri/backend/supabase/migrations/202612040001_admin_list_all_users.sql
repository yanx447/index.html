-- Premium management showed only 200 people (2026-12-04). Safe to run more than once.
--
-- admin_list_users() ended in `order by created_at desc limit 200`. With 222 accounts the 22 oldest fell off the list —
-- the owner's own account among them, so „ჩემი თავი" was missing and every tab counted at most 200.
-- The list now returns every profile, the caller first, then newest first. The owner check is unchanged (is_owner()).
create or replace function public.admin_list_users(term text default '')
returns setof public.profiles language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'not allowed'; end if;
  return query select * from public.profiles p
    where term = '' or p.display_name ilike '%' || term || '%' or p.email ilike '%' || term || '%' or p.phone ilike '%' || term || '%'
    order by (p.id = auth.uid()) desc, p.created_at desc;
end $$;
revoke all on function public.admin_list_users(text) from public, anon;
grant execute on function public.admin_list_users(text) to authenticated;
