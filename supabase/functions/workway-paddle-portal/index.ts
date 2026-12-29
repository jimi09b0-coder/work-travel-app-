import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const auth = req.headers.get("Authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!token) return json({ error: "سجّل الدخول أولاً." }, 401);
    const url = Deno.env.get("SUPABASE_URL");
    const anon = Deno.env.get("SUPABASE_ANON_KEY");
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const paddleKey = Deno.env.get("PADDLE_API_KEY");
    const environment = Deno.env.get("PADDLE_ENVIRONMENT") || "sandbox";
    if (!url || !anon || !service || !paddleKey) return json({ error: "إدارة الاشتراك غير مهيأة بعد." }, 503);
    const userClient = createClient(url, anon, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false, autoRefreshToken: false } });
    const { data: authData, error: authError } = await userClient.auth.getUser(token);
    if (authError || !authData.user) return json({ error: "انتهت جلسة الدخول." }, 401);

    const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: subscriptions, error } = await admin.from("billing_subscriptions")
      .select("provider_customer_id,provider_subscription_id")
      .eq("user_id", authData.user.id).eq("provider", "paddle")
      .in("status", ["active", "trialing", "past_due", "paused", "cancelled"])
      .not("provider_customer_id", "is", null)
      .order("updated_at", { ascending: false }).limit(25);
    if (error) throw error;
    const customerId = subscriptions?.[0]?.provider_customer_id;
    if (!customerId || !/^ctm_[a-z0-9]{26}$/i.test(customerId)) return json({ error: "لا يوجد اشتراك مرتبط بحسابك حتى الآن." }, 404);
    const subscriptionIds = [...new Set((subscriptions || []).map((s) => s.provider_subscription_id).filter((id) => typeof id === "string" && /^sub_[a-z0-9]{26}$/i.test(id)))];
    const apiBase = environment === "sandbox" ? "https://sandbox-api.paddle.com" : "https://api.paddle.com";
    const response = await fetch(`${apiBase}/customers/${customerId}/portal-sessions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${paddleKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(subscriptionIds.length ? { subscription_ids: subscriptionIds } : {}),
      signal: AbortSignal.timeout(15000),
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Paddle portal session failed", response.status, JSON.stringify(body).slice(0, 500));
      return json({ error: "تعذر فتح إدارة الاشتراك. حاول مجدداً." }, 502);
    }
    const link = body?.data?.urls?.general?.overview;
    if (typeof link !== "string" || !link.startsWith("https://customer-portal.paddle.com/")) return json({ error: "رابط إدارة الاشتراك غير صالح." }, 502);
    return json({ portal_url: link });
  } catch (error) {
    console.error("workway-paddle-portal error", error);
    return json({ error: "حدث خطأ داخلي أثناء فتح إدارة الاشتراك." }, 500);
  }
});
