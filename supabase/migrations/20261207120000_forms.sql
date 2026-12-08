-- Forms for the rebuilt kyroslabs.tech.
-- 1. Lock the two legacy tables: anon may still INSERT (the live site writes to them until the
--    new site ships) but can no longer read, update or delete anyone's email.
alter table public."Waitlist" enable row level security;
alter table public."Contact" enable row level security;
drop policy if exists "anon can add to waitlist" on public."Waitlist";
create policy "anon can add to waitlist" on public."Waitlist" for insert to anon with check (true);
drop policy if exists "anon can send contact" on public."Contact";
create policy "anon can send contact" on public."Contact" for insert to anon with check (true);

-- 2. New tables. RLS on, no policies: nobody reaches them except through the functions below.
create table if not exists public.form_submissions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('contact', 'careers')),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  topic text check (char_length(topic) <= 80),
  message text not null check (char_length(message) between 1 and 5000),
  ip_hash text not null check (char_length(ip_hash) = 64)
);
alter table public.form_submissions enable row level security;
create index if not exists form_submissions_ip_recent on public.form_submissions (ip_hash, created_at desc);

create table if not exists public.update_subscribers (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null unique check (char_length(email) between 3 and 254),
  token uuid not null default gen_random_uuid() unique,
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  ip_hash text not null check (char_length(ip_hash) = 64)
);
alter table public.update_subscribers enable row level security;
create index if not exists update_subscribers_ip_recent on public.update_subscribers (ip_hash, created_at desc);

-- 3. One entry point. Refuses an 11th submission from the same IP hash inside a minute.
create or replace function public.submit_form(
  p_kind text, p_email text, p_ip_hash text,
  p_name text default null, p_topic text default null, p_message text default null
) returns text
language plpgsql security definer set search_path = public as $$
declare
  recent int;
  t uuid;
begin
  select (select count(*) from form_submissions where ip_hash = p_ip_hash and created_at > now() - interval '60 seconds')
       + (select count(*) from update_subscribers where ip_hash = p_ip_hash and created_at > now() - interval '60 seconds')
    into recent;
  if recent >= 10 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  if p_kind = 'updates' then
    insert into update_subscribers (email, ip_hash) values (lower(p_email), p_ip_hash)
    on conflict (email) do update set unsubscribed_at = null
    returning token into t;
    return t::text;
  elsif p_kind in ('contact', 'careers') then
    insert into form_submissions (kind, name, email, topic, message, ip_hash)
    values (p_kind, p_name, lower(p_email), p_topic, p_message, p_ip_hash);
    return 'ok';
  else
    raise exception 'unknown_kind' using errcode = 'P0001';
  end if;
end $$;

create or replace function public.confirm_update(p_token uuid) returns boolean
language sql security definer set search_path = public as $$
  update update_subscribers set confirmed_at = coalesce(confirmed_at, now()), unsubscribed_at = null
  where token = p_token returning true;
$$;

create or replace function public.unsubscribe_update(p_token uuid) returns boolean
language sql security definer set search_path = public as $$
  update update_subscribers set unsubscribed_at = now() where token = p_token returning true;
$$;

revoke all on function public.submit_form(text, text, text, text, text, text) from public;
revoke all on function public.confirm_update(uuid) from public;
revoke all on function public.unsubscribe_update(uuid) from public;
grant execute on function public.submit_form(text, text, text, text, text, text) to anon;
grant execute on function public.confirm_update(uuid) to anon;
grant execute on function public.unsubscribe_update(uuid) to anon;
