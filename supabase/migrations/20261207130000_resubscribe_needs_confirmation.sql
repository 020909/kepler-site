-- Review fix: re-entering an unsubscribed address must not reactivate it without a new confirmation,
-- and a confirmed, active subscriber's token is never returned (it would let anyone unsubscribe them).
create or replace function public.submit_form(
  p_kind text, p_email text, p_ip_hash text,
  p_name text default null, p_topic text default null, p_message text default null
) returns text
language plpgsql security definer set search_path = public as $$
declare
  recent int;
  existing update_subscribers%rowtype;
  t uuid;
begin
  select (select count(*) from form_submissions where ip_hash = p_ip_hash and created_at > now() - interval '60 seconds')
       + (select count(*) from update_subscribers where ip_hash = p_ip_hash and created_at > now() - interval '60 seconds')
    into recent;
  if recent >= 10 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  if p_kind = 'updates' then
    select * into existing from update_subscribers where email = lower(p_email);
    if not found then
      insert into update_subscribers (email, ip_hash) values (lower(p_email), p_ip_hash) returning token into t;
      return t::text;
    elsif existing.confirmed_at is not null and existing.unsubscribed_at is null then
      return 'already_subscribed';
    else
      update update_subscribers
        set confirmed_at = null, unsubscribed_at = null, token = gen_random_uuid(), ip_hash = p_ip_hash
        where id = existing.id
        returning token into t;
      return t::text;
    end if;
  elsif p_kind in ('contact', 'careers') then
    insert into form_submissions (kind, name, email, topic, message, ip_hash)
    values (p_kind, p_name, lower(p_email), p_topic, p_message, p_ip_hash);
    return 'ok';
  else
    raise exception 'unknown_kind' using errcode = 'P0001';
  end if;
end $$;

revoke all on function public.submit_form(text, text, text, text, text, text) from public;
grant execute on function public.submit_form(text, text, text, text, text, text) to anon;
