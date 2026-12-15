-- One row per day, written by /api/cron/traction with the service role. Downloads and stars are
-- running totals as GitHub reports them; the day's change is this row minus the previous one.
-- Repo views and clones are GitHub's own per-day counts and need GITHUB_TOKEN; null without it.
create table if not exists public.traction_snapshots (
  day date primary key,
  taken_at timestamptz not null default now(),
  downloads_total int not null,
  downloads_by_asset jsonb not null default '{}'::jsonb,
  stars int,
  forks int,
  repo_views int,
  repo_view_uniques int,
  repo_clones int,
  repo_clone_uniques int
);

alter table public.traction_snapshots enable row level security;
revoke all on table public.traction_snapshots from anon, authenticated;
