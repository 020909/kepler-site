-- APPLY ONLY AFTER SUPABASE_SERVICE_ROLE_KEY is set in Vercel (Preview and Production).
-- Once the site calls the form functions with the service role, nobody else needs them:
-- this closes direct anon calls to /rest/v1/rpc/* (token disclosure, honeypot and rate-limit bypass).
revoke execute on function public.submit_form(text, text, text, text, text, text, jsonb) from anon, authenticated;
revoke execute on function public.confirm_update(uuid) from anon, authenticated;
revoke execute on function public.unsubscribe_update(uuid) from anon, authenticated;
