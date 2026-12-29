-- WorkWay Smart commercial billing foundation.
-- Apply only after review; no payment provider is activated by this migration.
create table if not exists public.billing_plans (
  id text primary key,
  name jsonb not null default '{}'::jsonb,
  description jsonb not null default '{}'::jsonb,
  amount_minor bigint not null default 0 check (amount_minor >= 0),
  currency text not null default 'USD' check (currency ~ '^[A-Z]{3}$'),
  billing_interval text not null default 'month' check (billing_interval in ('month','year','one_time')),
  features jsonb not null default '[]'::jsonb,
  is_active boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.billing_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null references public.billing_plans(id),
  provider text not null check (provider in ('2checkout','handypay','chargily','manual')),
  provider_customer_id text,
  provider_subscription_id text,
  status text not null default 'pending'
    check (status in ('pending','trialing','active','past_due','cancelled','expired','refunded')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(provider, provider_subscription_id)
);

create index if not exists billing_subscriptions_user_status_idx
  on public.billing_subscriptions(user_id, status, current_period_end desc);

create table if not exists public.billing_payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  subscription_id uuid references public.billing_subscriptions(id) on delete set null,
  provider text not null check (provider in ('2checkout','handypay','chargily','manual')),
  provider_payment_id text,
  amount_minor bigint not null check (amount_minor >= 0),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  status text not null check (status in ('pending','succeeded','failed','refunded','disputed')),
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  unique(provider, provider_payment_id)
);

create table if not exists public.billing_webhook_events (
  id bigint generated always as identity primary key,
  provider text not null check (provider in ('2checkout','handypay','chargily')),
  provider_event_id text not null,
  event_type text not null,
  processed_at timestamptz,
  received_at timestamptz not null default now(),
  unique(provider, provider_event_id)
);

alter table public.billing_plans enable row level security;
alter table public.billing_subscriptions enable row level security;
alter table public.billing_payments enable row level security;
alter table public.billing_webhook_events enable row level security;

drop policy if exists "Active billing plans are readable" on public.billing_plans;
create policy "Active billing plans are readable"
  on public.billing_plans for select to anon, authenticated
  using (is_active = true);

drop policy if exists "Users can read own billing subscriptions" on public.billing_subscriptions;
create policy "Users can read own billing subscriptions"
  on public.billing_subscriptions for select to authenticated
  using (user_id = (select auth.uid()));

-- No client policies for payments or webhook events: only trusted server-side
-- service-role functions may read/write these tables. Never expose service keys.
revoke all on public.billing_plans from anon, authenticated;
grant select on public.billing_plans to anon, authenticated;
revoke all on public.billing_subscriptions from anon, authenticated;
grant select on public.billing_subscriptions to authenticated;
revoke all on public.billing_payments from anon, authenticated;
revoke all on public.billing_webhook_events from anon, authenticated;
