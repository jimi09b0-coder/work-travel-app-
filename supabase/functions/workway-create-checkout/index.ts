import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
});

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
    if (!url || !anon || !service || !paddleKey) {
      return json({ error: "خدمة الاشتراكات غير مهيأة بعد. لم يتم تفعيل الدفع." }, 503);
    }
    if (!["sandbox", "production"].includes(environment)) return json({ error: "PADDLE_ENVIRONMENT must be sandbox or production." }, 500);

    const userClient = createClient(url, anon, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false, autoRefreshToken: false } });
    const { data: authData, error: authError } = await userClient.auth.getUser(token);
    if (authError || !authData.user) return json({ error: "انتهت جلسة الدخول. سجّل الدخول مجدداً." }, 401);

    let input: { plan_id?: string };
    try { input = await req.json(); } catch { return json({ error: "بيانات الطلب غير صحيحة." }, 400); }
    const planId = String(input.plan_id || "");
    if (!["plus_monthly", "pro_monthly"].includes(planId)) return json({ error: "الخطة المطلوبة غير متاحة." }, 400);

    const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: plan, error: planError } = await admin.from("billing_plans")
      .select("id,name,amount_minor,currency,billing_interval,is_active,paddle_price_id")
      .eq("id", planId).eq("is_active", true).maybeSingle();
    if (planError) throw planError;
    if (!plan || !plan.paddle_price_id || !/^pri_[a-z0-9]{20,}$/i.test(plan.paddle_price_id)) {
      return json({ error: "هذه الخطة لم تُجهّز للبيع بعد. يرجى المحاولة لاحقاً." }, 409);
    }

    const apiBase = environment === "sandbox" ? "https://sandbox-api.paddle.com" : "https://api.paddle.com";
    const paddleResponse = await fetch(`${apiBase}/transactions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${paddleKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ price_id: plan.paddle_price_id, quantity: 1 }],
        collection_mode: "automatic",
        custom_data: { workway_user_id: authData.user.id, workway_plan_id: plan.id, integration: "workway-smart" },
      }),
      signal: AbortSignal.timeout(15000),
    });
    const paddleBody = await paddleResponse.json().catch(() => ({}));
    if (!paddleResponse.ok) {
      console.error("Paddle transaction creation failed", paddleResponse.status, JSON.stringify(paddleBody).slice(0, 700));
      return json({ error: "تعذر إنشاء جلسة الدفع. لم يتم خصم أي مبلغ." }, 502);
    }
    const transaction = paddleBody?.data;
    const checkoutUrl = transaction?.checkout?.url;
    if (!transaction?.id || typeof checkoutUrl !== "string" || !checkoutUrl.startsWith("https://")) {
      console.error("Paddle transaction missing checkout URL", transaction?.id || "no transaction id");
      return json({ error: "لم يُرجع مزود الدفع رابط إتمام آمن. لم يتم خصم أي مبلغ." }, 502);
    }

    const { error: paymentError } = await admin.from("billing_payments").insert({
      user_id: authData.user.id,
      provider: "paddle",
      provider_payment_id: transaction.id,
      amount_minor: Number(plan.amount_minor || 0),
      currency: String(plan.currency || "USD").toUpperCase(),
      status: "pending",
    });
    if (paymentError) {
      console.error("Unable to record pending Paddle transaction", paymentError.message);
      return json({ error: "تعذر تسجيل محاولة الدفع بأمان. يرجى المحاولة لاحقاً." }, 500);
    }
    return json({ checkout_url: checkoutUrl, transaction_id: transaction.id });
  } catch (error) {
    console.error("workway-create-checkout error", error);
    return json({ error: "حدث خطأ داخلي أثناء إعداد الدفع." }, 500);
  }
});
