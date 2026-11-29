-- Security hardening (Supabase advisor, 2026-11-29). Safe to run more than once.
-- 1. Trigger functions are not API endpoints: nobody calls them over /rest/v1/rpc. Postgres does not check EXECUTE
--    when a trigger fires, so revoking it changes nothing for the triggers and closes 14 SECURITY DEFINER doors.
--    (community_banned, conversation_blocked, is_admin, is_premium, can_read_market_media stay callable: RLS policies
--    call them as the signed-in user.)
do $$
declare f text;
begin
  foreach f in array array['count_comment', 'count_post_reaction', 'count_share', 'feed_post_guard', 'fill_author_name',
    'handle_new_user', 'notify_friendship', 'notify_message', 'notify_message_reaction', 'notify_new_post',
    'notify_settings_guard', 'push_after_insert', 'refuse_objectionable', 'touch_conversation', 'feed_views_unhide']
  loop
    if exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
               where n.nspname = 'public' and p.proname = f and p.prorettype = 'trigger'::regtype) then
      execute format('revoke execute on function public.%I() from public, anon, authenticated', f);
    end if;
  end loop;
end $$;

-- 2. A fixed search_path for the functions that had none (advisor: function_search_path_mutable)
do $$
declare r record;
begin
  for r in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname in ('sima_emoji', 'sima_text', 'feed_views_unhide', 'song_lesson_public')
  loop
    execute format('alter function %s set search_path = public', r.sig);
  end loop;
end $$;
