import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" } });
}
const agents = [
  { id: "scout-global", name: "Scout Global", terms: ["job","jobs","emploi","وظيف","عمل","recruit","chauffeur","agriculture","farm","hotel","hôtel"], role: "البحث عن فرص دولية وتحديد مصادرها؛ لا تختلق وظائف أو نتائج مباشرة." },
  { id: "lingua-ai", name: "Lingua AI", terms: ["tradui","translate","ترجم","translation","traduction","français","anglais"], role: "الترجمة المهنية بين العربية والفرنسية والإنجليزية." },
  { id: "job-analyst", name: "Job Analyst", terms: ["match","مناسب","تحليل","analyse","analyze","qualification","skills","راتب","salary"], role: "تحليل متطلبات الوظيفة والتوافق والفجوات دون اختلاق معلومات." },
  { id: "cv-expert", name: "CV Expert", terms: ["cv","resume","سيرة","curriculum","cover letter","lettre de motivation","رسالة تحفيز"], role: "تحسين السيرة ورسائل التغطية دون اختراع خبرة أو شهادات." },
  { id: "apply-agent", name: "Apply Agent", terms: ["apply","application","postuler","candidature","تقديم","طلب","متابعة"], role: "تجهيز ملفات التقديم وقوائم المتابعة؛ لا يرسل طلباً خارجياً دون تكامل وتأكيد." },
  { id: "travel-agent", name: "Travel Agent", terms: ["visa","travel","voyage","سفر","تأشيرة","هجرة","relocation"], role: "تخطيط السفر والوثائق وإحالة المستخدم للمصادر الحكومية الرسمية." },
  { id: "qa-guardian", name: "QA Guardian", terms: ["bug","error","test","اختبار","خلل","خطأ","quality"], role: "تحليل الأخطاء واقتراح اختبارات قابلة للتحقق، دون ادعاء اختبار جهاز لم يتم الوصول إليه." },
  { id: "security-agent", name: "Security Agent", terms: ["security","privacy","أمان","خصوصية","password","كلمة المرور"], role: "حماية البيانات والتنبيه من الاحتيال؛ لا تطلب أسراراً أو رموز تحقق." },
  { id: "release-manager", name: "Launch & Growth Agent", terms: ["publish","publication","release","deploy","store","play store","نشر","إطلاق","ترويج","متابعة التطبيق","مراقبة التطبيق"], role: "إدارة خطة إصدار WorkWay Smart: فحص CI والبناء والتوقيع، تجهيز وصف المتجر والأصول وسياسة الخصوصية، متابعة حالة النشر والأعطال ومؤشرات الاستخدام، إعداد سجل إصدار وخطة إصلاح. لا تدّعِ النشر على متجر أو موقع ولا تنفذ إطلاقاً خارجياً دون صلاحيات وتأكيد ونتيجة موثقة." }
];
function route(question: string) {
  const q = question.toLocaleLowerCase();
  const ranked = agents.map(a => ({ ...a, score: a.terms.reduce((n, term) => n + (q.includes(term) ? 1 : 0), 0) }))
    .filter(a => a.score > 0).sort((a,b) => b.score-a.score).slice(0,3);
  return ranked.length ? ranked : [agents[0]];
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
    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!supabaseUrl || !anonKey) return json({ error: "خدمة الحسابات غير مهيأة على الخادم." }, 500);
    if (!apiKey) return json({ error: "مفتاح الذكاء الاصطناعي غير متاح في إعدادات الخادم." }, 503);
    const userClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: "Bearer " + token } }, auth: { persistSession: false, autoRefreshToken: false } });
    const userResult = await userClient.auth.getUser(token);
    if (userResult.error || !userResult.data.user) return json({ error: "انتهت جلسة الدخول. سجل الدخول مجدداً." }, 401);
    let body: { question?: string; language?: string; context?: string };
    try { const parsed: unknown = await req.json(); if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return json({ error: "يجب إرسال بيانات الطلب بصيغة كائن JSON." }, 400); body = parsed as typeof body; }
    catch { return json({ error: "صيغة الطلب غير صحيحة." }, 400); }
    const question = String(body.question || "").trim().slice(0,1200);
    if (!question) return json({ error: "اكتب سؤالك أولاً." }, 400);
    const language = ["ar","fr","en"].includes(String(body.language)) ? String(body.language) : "ar";
    const context = String(body.context || "").trim().slice(0, 1200);
    const selected = route(question);
    const languageName = language === "ar" ? "العربية" : language === "fr" ? "الفرنسية" : "الإنجليزية";
    const instructions = [
      "أنت منسق فريق وكلاء WorkWay Smart. أجب بلغة المستخدم: " + languageName + ".",
      "الوكلاء المتاحون: " + agents.map(a => a.name + " (" + a.id + "): " + a.role).join("\n"),
      "الوكلاء المختارون لهذه المهمة: " + selected.map(a => a.name + ": " + a.role).join("\n"),
      "قدّم نتيجة عملية وخطوات تحقق. افصل بين ما تم التحقق منه وما هو مقترح. لا تقل إنك نفذت عملاً خارجياً إلا بوجود نتيجة أداة نجاح صريحة.",
      "عند طلب النشر: فرّق بين نجاح البناء، جاهزية الإصدار، الإرسال للمتجر، والموافقة/النشر العام. لا تعتبر أياً منها دليلاً على الآخر. اذكر ما يتطلب وصولاً لحساب Play Console أو متجر آخر. لا تنشئ حملات مدفوعة ولا تشتري خدمات.",
      "لا تخترع وظائف أو رواتب أو شركات أو روابط أو إحصاءات. لا تضمن الحصول على تأشيرة أو وظيفة.",
      "لا تطلب كلمات المرور أو رموز التحقق أو مفاتيح API أو بيانات الدفع. لا تكشف بيانات مستخدمين.",
      "سياق التطبيق غير الحساس: " + (context || "غير متوفر")
    ].join("\n\n");
    const requestId = crypto.randomUUID();
    console.info("[workway-assistant] request_started", JSON.stringify({ request_id: requestId, agents: selected.map(a=>a.id), language }));
    let response: Response;
    try {
      response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST", signal: AbortSignal.timeout(20000),
        headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({ model: "gpt-4.1-mini", instructions, input: question, max_output_tokens: 650, store: false })
      });
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === "TimeoutError";
      console.error("[workway-assistant] upstream_error", timedOut ? "timeout" : "connection");
      return json({ error: timedOut ? "تأخر رد المساعد. أعد المحاولة." : "تعذر الاتصال بخدمة الذكاء الاصطناعي." }, timedOut ? 504 : 502);
    }
    if (!response.ok) {
      const detail = await response.text();
      console.error("[workway-assistant] upstream_status", response.status, detail.slice(0,350));
      return json({ error: response.status === 401 ? "مفتاح OpenAI غير صالح." : response.status === 429 ? "رصيد API غير كافٍ أو تجاوز حد الاستخدام." : "خدمة الذكاء الاصطناعي تواجه مشكلة مؤقتة." }, response.status === 429 ? 429 : 502);
    }
    const result = await response.json();
    let answer = String(result.output_text || "").trim();
    if (!answer && Array.isArray(result.output)) answer = result.output.flatMap((item:any)=>Array.isArray(item.content)?item.content:[]).filter((p:any)=>p.type==="output_text").map((p:any)=>p.text||"").join("\n").trim();
    if (!answer) return json({ error: "لم تصل إجابة صالحة. أعد المحاولة." }, 502);
    console.info("[workway-assistant] request_succeeded", JSON.stringify({ request_id: requestId, agent_ids: selected.map(a=>a.id), answer_chars: answer.length }));
    return json({ answer, request_id: requestId, agents: selected.map(a=>({ id:a.id, name:a.name })) });
  } catch (err) {
    console.error("[workway-assistant] unexpected_error", err);
    return json({ error: "حدث خطأ غير متوقع في المساعد." }, 500);
  }
});