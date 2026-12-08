-- Retention promised on /privacy, enforced daily at 04:17 UTC.
create extension if not exists pg_cron;

create or replace function public.purge_expired_form_data() returns void
language sql security definer set search_path = public as $$
  delete from update_subscribers where confirmed_at is null and unsubscribed_at is null and created_at < now() - interval '30 days';
  delete from form_submissions where kind = 'careers' and created_at < now() - interval '1 year';
  delete from form_submissions where kind = 'contact' and created_at < now() - interval '2 years';
$$;
revoke all on function public.purge_expired_form_data() from public, anon, authenticated;

select cron.schedule('purge-expired-form-data', '17 4 * * *', 'select public.purge_expired_form_data()');
