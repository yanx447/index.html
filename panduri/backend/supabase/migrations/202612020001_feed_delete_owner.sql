-- Community posts (videos, photos, text): a member deletes only their own; someone else's only the app's owner.
-- Before: "own or admin posts remove" — anyone the owner ever gave role 'admin' could delete every member's video.
-- public.is_owner() is the owner's confirmed account (server-side only), so the right cannot be handed on.
-- Reported posts still go through admin_resolve_report(), which stays as it was.
-- Safe to run again.

drop policy if exists "own or admin posts remove" on public.feed_posts;
drop policy if exists "own or owner posts remove" on public.feed_posts;
create policy "own or owner posts remove" on public.feed_posts for delete to authenticated
  using (author = (select auth.uid()) or (select public.is_owner()));
