import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type, paddle-signature", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function verifySignature(rawBody: string, header: string, secret: string) {
  const fields = header.split(";").map((part) => part.trim().split("=", 2));
  const timestamp = fields.find(([key]) => key === "ts")?.[1];
  const signatures = fields.filter(([key]) => key === "h1").map(([, value]) => value);
  if (!timestamp || !/^\d+$/.test(timestamp) || !signatures.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signed = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${timestamp}:${rawBody}`));
  const expected = [...new Uint8Array(signed)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return signatures.some((signature) => constantTimeEqual(signature, expected));
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const secret = Deno.env.get("PADDLE_WEBHOOK_SECRET");
  const url = Deno.env.get("SUPABASE_URL");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!secret || !url || !service) return json({ error: "Webhook endpoint is not configured" }, 503);

  try {
    const rawBody = await req.text();
    const signature = req.headers.get("Paddle-Signature") || "";
    if (!(await verifySignature(rawBody, signature, secret))) return json({ error: "Invalid webhook signature" }, 401);

    const event = JSON.parse(rawBody);
    const eventId = String(event.event_id || "");
    const eventType = String(event.event_type || "");
    const data = event.data || {};
    if (!eventId || !eventType || !data.id) return json({ error: "Malformed Paddle event" }, 400);

    const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error: insertError } = await admin.from("billing_webhook_events").insert({
      provider: "paddle", provider_event_id: eventId, event_type: eventType,
    });
    if (insertError && insertError.code !== "23505") throw insertError;
    if (insertError?.code === "23505") {
      const { data: previous, error: lookupError } = await admin.from("billing_webhook_events")
        .select("processed_at").eq("provider", "paddle").eq("provider_event_id", eventId).maybeSingle();
      if (lookupError) throw lookupError;
      if (previous?.processed_at) return json({ received: true, duplicate: true });
    }

    if (eventType === "transaction.completed" || eventType === "transaction.payment_failed") {
      const status = eventType === "transaction.completed" ? "succeeded" : "failed";
      const { error } = await admin.from("billing_payments").update({
        status, paid_at: status === "succeeded" ? new Date().toISOString() : null,
      }).eq("provider", "paddle").eq("provider_payment_id", data.id);
      if (error) throw error;
    }

    if (["subscription.created", "subscription.updated", "subscription.canceled", "subscription.paused", "subscription.resumed"].includes(eventType)) {
      const custom = data.custom_data || {};
      const userId = String(custom.workway_user_id || "");
      let planId = String(custom.workway_plan_id || "");
      const priceId = data.items?.[0]?.price?.id || data.items?.[0]?.price_id || null;
      if (!planId && priceId) {
        const { data: plan, error } = await admin.from("billing_plans").select("id").eq("paddle_price_id", priceId).maybeSingle();
        if (error) throw error;
        planId = plan?.id || "";
      }
      if (!userId || !planId) {
        console.error("Paddle subscription is missing WorkWay user or plan metadata", data.id);
        return json({ error: "Subscription metadata is incomplete" }, 422);
      }
      const rawStatus = eventType === "subscription.canceled" ? "cancelled" : String(data.status || "pending");
      const allowed = ["trialing", "active", "past_due", "paused", "cancelled", "expired"];
      const status = allowed.includes(rawStatus) ? rawStatus : "pending";
      const period = data.current_billing_period || {};
      const { error } = await admin.from("billing_subscriptions").upsert({
        user_id: userId, plan_id: planId, provider: "paddle",
        provider_customer_id: data.customer_id || null,
        provider_subscription_id: data.id,
        status,
        current_period_start: period.starts_at || null,
        current_period_end: period.ends_at || null,
        cancel_at_period_end: Boolean(data.scheduled_change?.action === "cancel"),
        updated_at: new Date().toISOString(),
      }, { onConflict: "provider,provider_subscription_id" });
      if (error) throw error;
    }

    const { error: markError } = await admin.from("billing_webhook_events").update({ processed_at: new Date().toISOString() })
      .eq("provider", "paddle").eq("provider_event_id", eventId);
    if (markError) throw markError;
    return json({ received: true });
  } catch (error) {
    console.error("workway-paddle-webhook error", error);
    return json({ error: "Webhook processing failed; Paddle may retry delivery." }, 500);
  }
});
