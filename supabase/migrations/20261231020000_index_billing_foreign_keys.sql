-- Add covering indexes for billing foreign-key access paths flagged by Supabase.
-- These indexes are additive and do not change RLS or browser access.
create index if not exists billing_payments_subscription_id_idx
  on public.billing_payments (subscription_id);

create index if not exists billing_payments_user_id_idx
  on public.billing_payments (user_id);

create index if not exists billing_subscriptions_plan_id_idx
  on public.billing_subscriptions (plan_id);
