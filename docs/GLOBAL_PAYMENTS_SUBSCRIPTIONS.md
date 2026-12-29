# WorkWay Smart — Global payments and subscriptions

## Decision

Use Paddle Billing as the first provider to evaluate for **WorkWay Smart digital-software subscriptions**. Paddle's official seller-country policy says it works with software businesses worldwide except its published unsupported-country list; Algeria is not on that list. Paddle's developer documentation says checkout can sell in 200+ countries and territories and automatically localizes currency, tax presentation, and available payment methods.

This is a provider-selection decision, **not evidence that WorkWay Smart has been approved**. Create a Paddle account for the actual legal business, submit the real product and company documents, and obtain written/portal approval before enabling live checkout.

Official references:
- Seller eligibility: https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle
- Customer countries and localization: https://developer.paddle.com/concepts/sell/supported-countries-locales/
- Payment methods: https://developer.paddle.com/concepts/payment-methods/
- SaaS subscriptions: https://developer.paddle.com/get-started/how-paddle-works/saas/

## Global coverage requirement

- Offer checkout to customers in every country Paddle marks as supported (200+ markets), not claim literal 100% country coverage.
- Respect provider blocks for sanctioned/restricted jurisdictions and any account-level risk decision.
- Let Paddle select the payment methods at checkout based on customer country, currency, and device. Do not hard-code a Visa/PayPal option as universally available.
- Localize displayed prices where supported; keep the plan's canonical price and billing interval in the backend.
- If a customer's country is unsupported or payment fails, show a clear translated message and do not grant paid entitlements.

## Product boundary / approval

The paid plans must sell access to WorkWay Smart software features (for example saved searches, application tracking tools, CV tools, alerts, and AI/software assistance). Do not describe the Paddle product as recruitment placement, human employment services, visa/legal representation, or a fee for securing a job. Paddle is a merchant-of-record for eligible software/digital products; its approval is required for the exact product and business model.

## Commercial module (separate from job search)

Keep billing isolated from job-search and application logic. The module should contain:
- Plan catalogue: Free, Plus, and Pro; monthly and annual prices configured server-side.
- Checkout session creation: authenticated user only; server validates plan/price and creates Paddle checkout.
- Subscription state: pending, trialing (only if configured), active, past_due, paused, canceled, expired.
- Customer portal: update payment method, view invoices, cancel/manage subscription.
- Entitlements: server-side checks; never trust a browser flag or client-supplied subscription status.
- Webhook processor: verify Paddle signature against raw request body, store event ID for idempotency, update subscription state, and grant/revoke entitlements only from verified events.
- Commercial admin view: plans, active subscriptions, cancellations, gross/net receipts, refunds, failed renewals, and provider status. Restrict to authorized staff.
- Arabic, French, and English interface; RTL-safe checkout return and account screens.

## Supabase data model proposal

Create private billing tables (RLS enabled; no public writes):
- `billing_customers`: user_id, provider_customer_id, created_at.
- `billing_subscriptions`: user_id, provider_subscription_id, provider_price_id, plan_code, status, current_period_start, current_period_end, cancel_at_period_end, updated_at.
- `billing_webhook_events`: provider_event_id unique, event_type, processed_at, processing_status (no card data).
- `billing_entitlements`: user_id, entitlement_code, active, source_subscription_id, updated_at.

Only server-side Edge Functions may create checkout sessions, process signed webhooks, and change entitlements. Never store card numbers or CVV. Never expose Paddle API secrets or Supabase service-role keys in the web app or Android package.

## Release gates

1. Confirm legal company name, registration country, business activity, payout bank/account, and tax details.
2. Apply to Paddle and get approval for WorkWay Smart's exact software subscription model.
3. Add provider secrets to Supabase Edge Function secrets (not GitHub source or frontend config).
4. Implement checkout, signed webhook verification, idempotency, customer portal, and RLS-protected subscription records.
5. Test sandbox: successful payment, declined payment, duplicate webhook, renewal, cancellation, refund, and unsupported-country checkout.
6. Enable live mode only after provider approval and end-to-end production verification.

Until the release gates pass, the app must label subscriptions as coming soon / not yet available and must not simulate successful payments or unlock paid features.
