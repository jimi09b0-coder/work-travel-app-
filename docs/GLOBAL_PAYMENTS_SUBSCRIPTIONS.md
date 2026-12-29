# WorkWay Smart — Global payments and subscriptions

## Decision

Use Paddle Billing as the first provider to evaluate for **WorkWay Smart digital-software subscriptions**. Paddle's official seller-country policy says it works with software businesses worldwide except its published unsupported-country list; Algeria is not on that list. Paddle's developer documentation says checkout can sell in 200+ countries and territories and automatically localizes currency, tax presentation, and available payment methods.

This is a provider-selection decision, **not evidence that WorkWay Smart has been approved**. Algeria is absent from Paddle's published unsupported-seller list, but Paddle can still request additional verification or reject a particular business model. Create a Paddle account for the actual legal business, submit the real product and company documents, and obtain account approval before enabling live checkout.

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

## Payout reality for an Algerian business

Paddle does not list Algerian dinars (DZD) among its supported payout currencies. Its published payout options include USD, EUR, GBP and other listed currencies; sellers can receive funds by bank/wire transfer or Payoneer, subject to account and country eligibility. Before launch, confirm with the receiving Algerian bank that it can receive the selected currency by international SWIFT transfer, and ask Paddle to confirm the payout route for the registered business. Bank/intermediary fees and currency conversion may apply. Do not assume that customer payments in many currencies mean the seller can withdraw in DZD.

Official payout references:
- Payout currencies: https://www.paddle.com/help/manage/get-paid/can-i-be-paid-in-my-local-currency
- Payout schedule and methods: https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid
- Payout fees: https://www.paddle.com/help/manage/get-paid/is-there-a-fee-taken-for-payouts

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

## Implemented in the repository

The following code has been committed and the three Edge Functions are **deployed and ACTIVE** in Supabase project `qtbidcnjbcqjfzcrykxm`. The billing migrations are applied there. **Live payments are not enabled** because the Paddle seller account, API key, webhook secret, approved products, and real price IDs are not configured yet:
- `supabase/migrations/20261229020000_commercial_billing_foundation.sql`: isolated billing tables and RLS policies.
- `supabase/migrations/20261229030000_add_paddle_billing_provider.sql`: Paddle provider constraints and unique provider IDs.
- `supabase/migrations/20261229031000_add_paddle_price_catalog.sql`: server-managed Paddle price IDs and inactive Plus/Pro plan placeholders.
- `supabase/migrations/20261229032000_add_paused_billing_status.sql`: paused subscription state.
- `supabase/functions/workway-create-checkout/index.ts`: requires a valid Supabase user, accepts only server-known plan IDs, reads the active Paddle price from the database, and creates an automatic Paddle transaction.
- `supabase/functions/workway-paddle-webhook/index.ts`: verifies Paddle-Signature over the raw body, applies a timestamp tolerance, deduplicates event IDs, records completed/failed transactions, and mirrors subscription lifecycle state.
- `supabase/functions/workway-paddle-portal/index.ts`: creates a fresh authenticated customer portal link for the signed-in account.
- `tests/billing-security.test.mjs`: regression checks for provider isolation, disabled plans, authentication, signature verification, and secret isolation.

The current schema uses `billing_plans`, `billing_subscriptions`, `billing_payments`, and `billing_webhook_events`; no card numbers or CVV are stored. Billing tables have RLS enabled. The client cannot write payment records or webhook events. Paid plans are deliberately inactive and have no Paddle price IDs until the seller account is approved and catalog IDs are configured.

### Required Supabase Edge Function secrets

Set these in the **correct Supabase project** (`qtbidcnjbcqjfzcrykxm`) only after account approval:
- `PADDLE_API_KEY`: server-side Paddle API key with transaction-write and customer-portal-session-write permissions.
- `PADDLE_WEBHOOK_SECRET`: secret for the Paddle notification destination used by this webhook.
- `PADDLE_ENVIRONMENT`: `sandbox` for tests; `production` only after approval and end-to-end checks.
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase provides this to Edge Functions as a server-side runtime secret; if this project has overridden defaults, set the correct service-role key through Supabase Secrets. Never put it in the app.
- `PADDLE_PRICE_PLUS_MONTHLY` is **not used**; the Paddle price ID is read from `billing_plans.paddle_price_id` so the browser cannot choose or override a price.

After reviewing and applying migrations, deploy:
```sh
supabase functions deploy workway-create-checkout
supabase functions deploy workway-paddle-webhook --no-verify-jwt
supabase functions deploy workway-paddle-portal
```
The webhook is the only public endpoint and authenticates requests using Paddle's signature. Checkout and portal require the user's Supabase JWT.

Configure Paddle notification events at minimum:
- `transaction.completed`
- `transaction.payment_failed`
- `subscription.created`
- `subscription.updated`
- `subscription.canceled`
- `subscription.paused`
- `subscription.resumed`

Set the notification destination URL to:
`https://qtbidcnjbcqjfzcrykxm.supabase.co/functions/v1/workway-paddle-webhook`

Paddle API references:
- Transactions: https://developer.paddle.com/api-reference/transactions/create-transaction/
- Signature verification: https://developer.paddle.com/webhooks/about/signature-verification/
- Customer portal: https://developer.paddle.com/api-reference/customer-portals/create-customer-portal-session/
- Go-live checklist: https://developer.paddle.com/build/go-live-checklist/

## Release gates

1. Confirm legal company name, registration country, business activity, payout bank/account, and tax details.
2. Apply to Paddle and get approval for WorkWay Smart's exact software subscription model.
3. Add provider secrets to Supabase Edge Function secrets (not GitHub source or frontend config).
4. Implement checkout, signed webhook verification, idempotency, customer portal, and RLS-protected subscription records.
5. Test sandbox: successful payment, declined payment, duplicate webhook, renewal, cancellation, refund, and unsupported-country checkout.
6. Enable live mode only after provider approval and end-to-end production verification.

Until the release gates pass, the app must label subscriptions as coming soon / not yet available and must not simulate successful payments or unlock paid features.
