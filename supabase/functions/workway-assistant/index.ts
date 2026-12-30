import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "طريقة الطلب غير مدعومة." }, 405);

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!token) return json({ error: "يرجى تسجيل الدخول لاستخدام المساعد." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!supabaseUrl || !anonKey) {
      console.error("Missing Supabase runtime environment variable(s)");
      return json({ error: "خدمة الحسابات غير مهيأة على الخادم." }, 500);
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: "Bearer " + token } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const userResult = await userClient.auth.getUser(token);
    if (userResult.error || !userResult.data.user) {
      return json({ error: "انتهت جلسة الدخول. سجل الدخول مجدداً." }, 401);
    }

    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) {
      console.error("OPENAI_API_KEY secret is missing in runtime");
      return json({ error: "المفتاح غير متاح داخل خادم Supabase. تحقق من Secrets للمشروع الصحيح." }, 503);
    }

    let body: { question?: string; language?: string; context?: string };
    try {
      const parsed: unknown = await req.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return json({ error: "يجب إرسال بيانات الطلب بصيغة كائن JSON." }, 400);
      }
      body = parsed as { question?: string; language?: string; context?: string };
    } catch {
      return json({ error: "صيغة الطلب غير صحيحة." }, 400);
    }

    const question = String(body.question || "").trim().slice(0, 1200);
    if (!question) return json({ error: "اكتب سؤالك أولاً." }, 400);
    const language = ["ar", "fr", "en"].includes(String(body.language)) ? String(body.language) : "fr";
    const context = String(body.context || "").trim().slice(0, 1200);
    const languageName = language === "ar" ? "العربية" : language === "fr" ? "الفرنسية" : "الإنجليزية";

    const agent = ["general", "career", "cv", "mobility", "business", "safety", "health_heritage"].includes(String(body.agent || "")) ? String(body.agent) : "general";
    const agentProfiles: Record<string, string> = {
      general: "أنت المنسق العام: افهم الطلب، لخّص الخطوات، ووجّه المستخدم إلى الوكيل المتخصص عند الحاجة.",
      career: "أنت وكيل التوظيف الدولي: ساعد في تحليل الوظائف والمهارات ومتطلبات الإعلان. لا تخترع وظائف أو عروضاً أو رواتب.",
      cv: "أنت وكيل السيرة الذاتية: حسّن الصياغة المهنية، أبرز الخبرات بصدق، ولا تضف مؤهلات أو خبرات غير مؤكدة.",
      mobility: "أنت وكيل التنقل والسفر: وضّح خطوات التأشيرة والعمل والسفر، واستند إلى الجهات الحكومية والسفارات للتحقق من الشروط.",
      business: "أنت وكيل الأعمال والمشاريع: حوّل الأفكار إلى خطة تنفيذ ومخاطر ومراحل ومؤشرات قابلة للقياس. لا تعد بأرباح.",
      safety: "أنت وكيل السلامة الرقمية: نبّه إلى التصيد والاحتيال وحماية الحسابات والبيانات. لا تطلب كلمات مرور أو رموز تحقق.",
      health_heritage: "أنت وكيل معرفة صحية وتراث نبوي: اشرح الموروث الإسلامي مع تمييز الرواية التاريخية عن الدليل السريري الحديث. لا تشخّص ولا تصف علاجاً بديلاً، ولا تضمن الشفاء. شجّع على مراجعة طبيب مؤهل، واطلب رعاية عاجلة عند علامات الخطر. لا تقدّم جرعات أو وصفات علاجية لمرض محدد."
    };
    const instructions = agentProfiles[agent] + "\nأجب بلغة المستخدم: " + languageName + ".\n" +
      "قدّم إجابات عملية ومختصرة. ساعد في البحث عن الوظائف وفهم الإعلانات والسيرة الذاتية والتقديم واختيار الدول والقطاعات.\n" +
      "إذا طلب المستخدم اقتراح وظائف، اسأله عن المهنة والخبرة والدولة والمدينة إن كانت ناقصة، ولا تخترع وظائف أو رواتب أو مواعيد أو روابط.\n" +
      "في التأشيرات والهجرة، لا تقدم ضمانات قانونية؛ وجّه إلى السفارات والجهات الحكومية الرسمية ونبّه من الاحتيال والدفع المسبق.\n" +
      "لا تطلب كلمات المرور أو رموز التحقق أو بيانات الدفع، ولا تدّعِ تنفيذ حجز أو تقديم طلب.\n" +
      "سياق اختياري من التطبيق: " + (context || "غير متوفر");

    let response: Response;
    try {
      // Bound upstream latency so the mobile UI cannot remain waiting indefinitely.
      response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions,
          input: question,
          max_output_tokens: 650,
          store: false,
        }),
      });
    } catch (fetchError) {
      const timedOut = fetchError instanceof DOMException && fetchError.name === "TimeoutError";
      console.error(timedOut ? "OpenAI request timed out" : "OpenAI connection failed:", fetchError);
      return json({
        error: timedOut
          ? "استغرق إعداد الإجابة وقتاً طويلاً. أعد المحاولة بعد قليل."
          : "تعذر الاتصال بخدمة الذكاء الاصطناعي. تحقق من الإنترنت ثم حاول مجدداً."
      }, timedOut ? 504 : 502);
    }

    if (!response.ok) {
      const detail = await response.text();
      console.error("OpenAI request failed:", response.status, detail.slice(0, 500));
      const message = response.status === 401
        ? "مفتاح الذكاء الاصطناعي غير صالح. استبدل OPENAI_API_KEY في Supabase Secrets بمفتاح API صالح."
        : response.status === 429
        ? "رصيد OpenAI API غير كافٍ أو تجاوزت حد الاستخدام. تحقق من Billing وLimits."
        : response.status === 400
        ? "رفضت خدمة OpenAI الطلب. تحقق من النموذج أو إعدادات API."
        : "خدمة الذكاء الاصطناعي تواجه مشكلة مؤقتة. حاول مرة أخرى.";
      return json({ error: message }, response.status === 401 ? 401 : response.status === 429 ? 429 : 502);
    }

    let result: any;
    try {
      result = await response.json();
    } catch {
      return json({ error: "تعذر قراءة إجابة المساعد." }, 502);
    }

    let answer = String(result.output_text || "").trim();
    if (!answer && Array.isArray(result.output)) {
      answer = result.output
        .flatMap((item: any) => Array.isArray(item.content) ? item.content : [])
        .filter((part: any) => part.type === "output_text")
        .map((part: any) => part.text || "")
        .join("\n")
        .trim();
    }
    if (!answer) return json({ error: "لم تصل إجابة صالحة. أعد صياغة السؤال." }, 502);
    return json({ answer });
  } catch (err) {
    console.error("WorkWay assistant unexpected error:", err);
    return json({ error: "حدث خطأ غير متوقع في المساعد. حاول مرة أخرى بعد قليل." }, 500);
  }
});
