-- Paddle supports paused subscriptions; keep the local lifecycle aligned with the provider.
alter table public.billing_subscriptions
  drop constraint if exists billing_subscriptions_status_check;
alter table public.billing_subscriptions
  add constraint billing_subscriptions_status_check
  check (status in ('pending','trialing','active','past_due','paused','cancelled','expired','refunded'));
