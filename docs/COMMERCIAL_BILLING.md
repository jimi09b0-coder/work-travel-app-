# WorkWay Smart — Commercial Billing

This is a separate commercial subsystem. Job search, applications, profiles, and travel checklists must remain usable independently of billing.

## Current state

- Provider-neutral database foundation is defined in migration `20261229020000_commercial_billing_foundation.sql`.
- No provider is activated, no live checkout is exposed, and no payment is considered successful until a verified provider webhook updates the subscription.
- Do not store card numbers, CVV, API secrets, private keys, or service-role keys in the browser or repository.

## Provider assessment for an Algerian-registered business

1. **2Checkout / Verifone — first global candidate, pending written merchant-country approval.** It advertises 200+ buyer markets, recurring subscriptions, and payouts by wire transfer / Payoneer / PayPal. Its public pages do not conclusively establish that a company incorporated in Algeria can open and receive payouts, so obtain written approval for the exact legal entity, bank country, payout currency, and WorkWay Smart business model before integration.
2. **HandyPay — local fallback candidate, early access only.** Its Algeria page advertises merchant onboarding, international card acceptance, recurring subscriptions, API/webhooks, and DZD payouts, but activation is subject to review. Verify contract, legal entity, payout route, supported buyer countries, and live API availability.
3. **Chargily Pay — Algeria-local option, not the global primary.** It supports CIB and EDAHABIA; its public material describes Visa/Mastercard as coming soon. Use only for eligible local payment flows after merchant activation.
4. **PayTabs — not shortlisted for an Algeria-incorporated merchant.** Its published supported merchant countries do not list Algeria.

## Required approval checklist before going live

- Written confirmation that an Algerian-registered company / legal entity is eligible.
- Confirmed payout to a bank account legally held by that entity, payout currencies, fees, reserves, and settlement schedule.
- Confirmed recurring billing, cancellations, refunds, chargebacks, tax/invoice responsibilities, and supported customer countries.
- Provider test account, API credentials, webhook signing secret, and successful sandbox tests.
- Legal review of the service terms, privacy notice, refund policy, and local Algerian requirements.

## Integration boundary

- Keep provider credentials in Supabase Edge Function secrets only.
- Create checkout sessions server-side; redirect to the provider's hosted checkout.
- Verify webhook signatures server-side; reject unsigned or replayed events.
- Deduplicate events using `billing_webhook_events(provider, provider_event_id)`.
- Update `billing_subscriptions` and `billing_payments` only from trusted server-side code.
- Grant paid features only from an active, server-verified subscription. Never trust a browser success URL.
- Keep billing administration separate from the candidate/employer experience.

## Proposed product tiers

The database supports monthly, annual, and one-time products with localized names, descriptions, and feature lists. Prices and benefits remain unset until the owner approves the commercial offer and provider fees are known. A free tier should remain available.
