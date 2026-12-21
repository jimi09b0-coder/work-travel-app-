create table if not exists public.job_feed_cache (
  provider text primary key,
  payload jsonb not null,
  fetched_at timestamptz not null default now()
);
alter table public.job_feed_cache enable row level security;
revoke all on table public.job_feed_cache from anon, authenticated;
grant all on table public.job_feed_cache to service_role;
