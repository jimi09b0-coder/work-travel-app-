import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function readKey(name: string, dictionaryName: string): string {
  const direct = Deno.env.get(name);
  if (direct) return direct;
  const raw = Deno.env.get(dictionaryName);
  if (!raw) return "";
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed.default === "string" ? parsed.default : "";
  } catch {
    return "";
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "طريقة الطلب غير مدعومة." }, 405);

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!token) return json({ error: "يرجى تسجيل الدخول لعرض مساحة التخزين." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const serviceKey = readKey("SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEYS");
    if (!supabaseUrl || !serviceKey) {
      console.error("Storage usage function is missing server configuration.");
      return json({ error: "خدمة مساحة التخزين غير مهيأة على الخادم." }, 503);
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: userError } = await admin.auth.getUser(token);
    if (userError || !userData.user) return json({ error: "انتهت جلسة الدخول. سجل الدخول مجدداً." }, 401);
    let body: { exclude_cv_path?: string } = {};
    try { body = await req.json(); } catch { /* An empty body is valid for a normal usage refresh. */ }
    const candidatePrefix = userData.user.id + "/";
    const excludeCvPath = typeof body.exclude_cv_path === "string" && body.exclude_cv_path.startsWith(candidatePrefix) && !body.exclude_cv_path.includes("..") ? body.exclude_cv_path : null;

    let usedBytes = 0;
    let fileCount = 0;
    let visitedFolders = 0;
    const maxFolders = 20000;

    async function walkBucket(bucketName: string, prefix = ""): Promise<void> {
      for (let offset = 0; ; offset += 1000) {
        const { data, error } = await admin.storage.from(bucketName).list(prefix, {
          limit: 1000,
          offset,
          sortBy: { column: "name", order: "asc" },
        });
        if (error) throw new Error("تعذر قراءة استهلاك مساحة التخزين.");
        const entries = data || [];
        for (const entry of entries as any[]) {
          const entryPath = prefix ? prefix + "/" + entry.name : entry.name;
          if (entry.id || entry.metadata) {
            if (!(bucketName === "cvs" && entryPath === excludeCvPath)) {
              const size = Number(entry.metadata?.size);
              if (Number.isFinite(size) && size > 0) usedBytes += size;
              fileCount += 1;
            }
          } else if (entry.name) {
            visitedFolders += 1;
            if (visitedFolders > maxFolders) throw new Error("تجاوز فحص التخزين الحد الآمن للمجلدات.");
            await walkBucket(bucketName, entryPath);
          }
        }
        if (entries.length < 1000) break;
      }
    }

    for (const bucketName of ["cvs", "user-documents", "company-assets"]) {
      await walkBucket(bucketName);
    }

    return json({ used_bytes: usedBytes, quota_bytes: 314572800, file_count: fileCount });
  } catch (error) {
    console.error("WorkWay storage usage failed:", error);
    return json({ error: error instanceof Error ? error.message : "تعذر حساب مساحة التخزين." }, 503);
  }
});
