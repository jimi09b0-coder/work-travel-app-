-- Add Paddle Billing as the approved candidate provider.
-- This is schema-only: checkout remains unavailable until Paddle approves the seller
-- and secrets + price IDs are configured in Supabase Edge Function secrets.
alter table public.billing_subscriptions
  drop constraint if exists billing_subscriptions_provider_check;
alter table public.billing_subscriptions
  add constraint billing_subscriptions_provider_check
  check (provider in ('paddle','2checkout','handypay','chargily','manual'));

alter table public.billing_payments
  drop constraint if exists billing_payments_provider_check;
alter table public.billing_payments
  add constraint billing_payments_provider_check
  check (provider in ('paddle','2checkout','handypay','chargily','manual'));

alter table public.billing_webhook_events
  drop constraint if exists billing_webhook_events_provider_check;
alter table public.billing_webhook_events
  add constraint billing_webhook_events_provider_check
  check (provider in ('paddle','2checkout','handypay','chargily'));

create unique index if not exists billing_subscriptions_paddle_id_unique
  on public.billing_subscriptions(provider_subscription_id)
  where provider = 'paddle' and provider_subscription_id is not null;

create unique index if not exists billing_payments_paddle_id_unique
  on public.billing_payments(provider_payment_id)
  where provider = 'paddle' and provider_payment_id is not null;
