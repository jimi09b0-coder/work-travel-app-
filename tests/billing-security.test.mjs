import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const migration = read("../supabase/migrations/20261229030000_add_paddle_billing_provider.sql");
const catalog = read("../supabase/migrations/20261229031000_add_paddle_price_catalog.sql");
const checkout = read("../supabase/functions/workway-create-checkout/index.ts");
const webhook = read("../supabase/functions/workway-paddle-webhook/index.ts");
const portal = read("../supabase/functions/workway-paddle-portal/index.ts");
const frontend = read("../index.html") + read("../app.js");

test("Paddle is isolated as a billing provider, not a job source", () => {
  assert.match(migration, /'paddle'/);
  assert.match(migration, /billing_subscriptions_provider_check/);
  assert.match(migration, /billing_payments_provider_check/);
  assert.match(migration, /billing_webhook_events_provider_check/);
});

test("paid plans remain disabled until approved price IDs are configured", () => {
  assert.match(catalog, /paddle_price_id text unique/);
  assert.match(catalog, /'plus_monthly'[\s\S]*?false/);
  assert.match(catalog, /'pro_monthly'[\s\S]*?false/);
  assert.match(checkout, /plan\.paddle_price_id/);
  assert.match(checkout, /eq\("is_active", true\)/);
  assert.match(checkout, /PADDLE_API_KEY/);
});

test("checkout requires an authenticated user and a server-owned plan ID", () => {
  assert.match(checkout, /auth\.getUser\(token\)/);
  assert.match(checkout, /\["plus_monthly", "pro_monthly"\]/);
  assert.match(checkout, /custom_data:[\s\S]*workway_user_id/);
  assert.doesNotMatch(checkout, /service_role.*console\.log/i);
});

test("webhook validates Paddle signature before parsing and mutating billing state", () => {
  assert.match(webhook, /Paddle-Signature/);
  assert.match(webhook, /HMAC/);
  assert.match(webhook, /timestamp.*rawBody|timestamp.*rawBody/s);
  assert.match(webhook, /billing_webhook_events/);
  assert.match(webhook, /onConflict: "provider,provider_subscription_id"/);
  assert.ok(webhook.indexOf("verifySignature(rawBody") < webhook.indexOf("JSON.parse(rawBody)"));
});

test("customer portal resolves the customer from the authenticated account", () => {
  assert.match(portal, /auth\.getUser\(token\)/);
  assert.match(portal, /eq\("user_id", authData\.user\.id\)/);
  assert.match(portal, /portal-sessions/);
  assert.match(portal, /customer-portal\.paddle\.com/);
});

test("Paddle API secrets never appear in browser-delivered source", () => {
  assert.doesNotMatch(frontend, /PADDLE_API_KEY|PADDLE_WEBHOOK_SECRET|SUPABASE_SERVICE_ROLE_KEY/);
});

test("subscription plans are visible in all three app languages without fake checkout", () => {
  const html = read("../index.html");
  const app = read("../app.js");
  const css = read("../style.css");
  assert.match(html, /id="subscriptions"/);
  for (const key of ["billing_title", "billing_free_name", "billing_plus_name", "billing_pro_name", "billing_global_note"]) {
    assert.ok((app.match(new RegExp(key + ":", "g")) || []).length >= 3, key + " must be translated in fr/en/ar");
  }
  assert.match(html, /disabled aria-disabled="true" data-i18n="billing_button_pending"/);
  assert.match(css, /\.billing-grid/);
});
