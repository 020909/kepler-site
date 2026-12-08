-- Abuse limits that hold even when someone calls the function directly instead of through the website.
--  * Email bombing: an unconfirmed address gets at most one confirmation email an hour and three a day,
--    and a contact address gets at most three auto-replies a day. Extra submissions are refused quietly.
--  * Bursts: 10 a minute and 30 a day per connection; 300 an hour across everyone (protects the email quota).
--  * Consent record: which wording a subscriber agreed to, and when.

alter table public.update_subscribers
  add column if not exists consent_version text,
  add column if not exists consent_at timestamptz,
  add column if not exists confirm_sent_at timestamptz,
  add column if not exists confirm_sends_day date,
  add column if not exists confirm_sends int not null default 0;

create index if not exists form_submissions_email_created on public.form_submissions (email, created_at);
create index if not exists form_submissions_ip_created on public.form_submissions (ip_hash, created_at);
create index if not exists update_subscribers_ip_created on public.update_subscribers (ip_hash, created_at);

create or replace function public.submit_form(
  p_kind text, p_email text, p_ip_hash text,
  p_name text default null, p_topic text default null, p_message text default null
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
    -- Unconfirmed or unsubscribed: send again only after an hour, and at most three times a day.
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
  elsif p_kind in ('contact', 'careers') then
    select count(*) into email_day from form_submissions where email = lower(p_email) and created_at > now() - interval '1 day';
    if email_day >= 10 then
      raise exception 'rate_limited' using errcode = 'P0001';
    end if;
    insert into form_submissions (kind, name, email, topic, message, ip_hash)
    values (p_kind, p_name, lower(p_email), p_topic, p_message, p_ip_hash);
    -- Store it, but stop auto-replying to an address that has already had three today.
    return case when email_day >= 3 then 'ok_quiet' else 'ok' end;
  else
    raise exception 'unknown_kind' using errcode = 'P0001';
  end if;
end $$;

revoke all on function public.submit_form(text, text, text, text, text, text) from public;
grant execute on function public.submit_form(text, text, text, text, text, text) to anon;
