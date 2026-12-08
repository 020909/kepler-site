-- Cohort 1 private beta applications: a new form kind with structured details, one application per address.
alter table public.form_submissions drop constraint form_submissions_kind_check;
alter table public.form_submissions add constraint form_submissions_kind_check check (kind in ('contact', 'careers', 'apply'));
alter table public.form_submissions add column if not exists details jsonb
  check (details is null or (jsonb_typeof(details) = 'object' and pg_column_size(details) <= 2000));

drop function if exists public.submit_form(text, text, text, text, text, text);

create or replace function public.submit_form(
  p_kind text, p_email text, p_ip_hash text,
  p_name text default null, p_topic text default null, p_message text default null, p_details jsonb default null
) returns text
language plpgsql security definer set search_path = public as $$
declare
  consent constant text := 'release-notes-2026-12-08';
  minute_count int;
  day_count int;
  hour_total int;
  email_day int;
  existing update_subscribers%rowtype;
  t uuid;
  sends int;
begin
  select (select count(*) from form_submissions where ip_hash = p_ip_hash and created_at > now() - interval '60 seconds')
       + (select count(*) from update_subscribers where ip_hash = p_ip_hash and created_at > now() - interval '60 seconds')
    into minute_count;
  select (select count(*) from form_submissions where ip_hash = p_ip_hash and created_at > now() - interval '1 day')
       + (select count(*) from update_subscribers where ip_hash = p_ip_hash and created_at > now() - interval '1 day')
    into day_count;
  if minute_count >= 10 or day_count >= 30 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  select (select count(*) from form_submissions where created_at > now() - interval '1 hour')
       + (select count(*) from update_subscribers where coalesce(confirm_sent_at, created_at) > now() - interval '1 hour')
    into hour_total;
  if hour_total >= 300 then
    raise exception 'busy' using errcode = 'P0001';
  end if;

  if p_kind = 'updates' then
    select * into existing from update_subscribers where email = lower(p_email);
    if not found then
      insert into update_subscribers (email, ip_hash, consent_version, consent_at, confirm_sent_at, confirm_sends_day, confirm_sends)
      values (lower(p_email), p_ip_hash, consent, now(), now(), current_date, 1)
      returning token into t;
      return t::text;
    elsif existing.confirmed_at is not null and existing.unsubscribed_at is null then
      return 'already_subscribed';
    end if;
    sends := case when existing.confirm_sends_day = current_date then existing.confirm_sends else 0 end;
    if (existing.confirm_sent_at is not null and existing.confirm_sent_at > now() - interval '1 hour') or sends >= 3 then
      return 'pending';
    end if;
    update update_subscribers
      set confirmed_at = null, unsubscribed_at = null, token = gen_random_uuid(), ip_hash = p_ip_hash,
          consent_version = consent, consent_at = now(),
          confirm_sent_at = now(), confirm_sends_day = current_date, confirm_sends = sends + 1
      where id = existing.id
      returning token into t;
    return t::text;
  elsif p_kind in ('contact', 'careers', 'apply') then
    -- One application per address: a repeat is acknowledged and sends nothing.
    if p_kind = 'apply' and exists (select 1 from form_submissions where kind = 'apply' and email = lower(p_email)) then
      return 'already_applied';
    end if;
    select count(*) into email_day from form_submissions where email = lower(p_email) and created_at > now() - interval '1 day';
    if email_day >= 10 then
      raise exception 'rate_limited' using errcode = 'P0001';
    end if;
    insert into form_submissions (kind, name, email, topic, message, ip_hash, details)
    values (p_kind, p_name, lower(p_email), p_topic, p_message, p_ip_hash, case when p_kind = 'apply' then p_details else null end);
    return case when email_day >= 3 then 'ok_quiet' else 'ok' end;
  else
    raise exception 'unknown_kind' using errcode = 'P0001';
  end if;
end $$;

revoke all on function public.submit_form(text, text, text, text, text, text, jsonb) from public;
grant execute on function public.submit_form(text, text, text, text, text, text, jsonb) to anon;

-- Retention: applications are kept for one year, like careers applications.
create or replace function public.purge_expired_form_data() returns void
language sql security definer set search_path = public as $$
  delete from update_subscribers where confirmed_at is null and unsubscribed_at is null and created_at < now() - interval '30 days';
  delete from form_submissions where kind in ('careers', 'apply') and created_at < now() - interval '1 year';
  delete from form_submissions where kind = 'contact' and created_at < now() - interval '2 years';
$$;
revoke all on function public.purge_expired_form_data() from public, anon, authenticated;
