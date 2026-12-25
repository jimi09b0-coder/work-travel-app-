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

async function removePrefixFiles(admin: ReturnType<typeof createClient>, bucketName: string, prefix: string) {
  const bucket = admin.storage.from(bucketName);
  const limit = 100;
  while (true) {
    const { data, error } = await bucket.list(prefix, {
      limit,
      offset: 0,
      sortBy: { column: "name", order: "asc" },
    });
    if (error) throw new Error("تعذر فحص ملفات الحساب في التخزين.");
    const files = (data || [])
      .filter((entry: any) => Boolean(entry.id || entry.metadata))
      .map((entry: any) => prefix + "/" + entry.name);
    if (files.length) {
      const { error: removeError } = await bucket.remove(files);
      if (removeError) throw new Error("تعذر حذف بعض ملفات الحساب من التخزين.");
    }
    if (!data || data.length < limit || files.length === 0) break;
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "طريقة الطلب غير مدعومة." }, 405);

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!token) return json({ error: "انتهت جلسة الدخول. سجل الدخول مجدداً." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const publishableKey = readKey("SUPABASE_ANON_KEY", "SUPABASE_PUBLISHABLE_KEYS");
    const secretKey = readKey("SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEYS");
    if (!supabaseUrl || !publishableKey || !secretKey) {
      console.error("Account deletion is missing required Supabase runtime configuration.");
      return json({ error: "خدمة حذف الحساب غير مهيأة على الخادم. لم يتم حذف الحساب." }, 503);
    }

    let body: { confirmation?: string };
    try {
      body = await req.json();
    } catch {
      return json({ error: "صيغة الطلب غير صحيحة." }, 400);
    }
    if (body.confirmation !== "DELETE_MY_ACCOUNT") {
      return json({ error: "تأكيد حذف الحساب غير صحيح." }, 400);
    }

    const userClient = createClient(supabaseUrl, publishableKey, {
      global: { headers: { Authorization: "Bearer " + token } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: userError } = await userClient.auth.getUser(token);
    if (userError || !userData.user) return json({ error: "تعذر التحقق من حسابك. سجل الدخول مجدداً." }, 401);

    const admin = createClient(supabaseUrl, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const userId = userData.user.id;

    // Remove every user-owned file from private and public asset buckets before
    // deleting Auth. This prevents orphaned documents and company images.
    await removePrefixFiles(admin, "cvs", userId);
    await removePrefixFiles(admin, "cvs", "applications/" + userId);
    await removePrefixFiles(admin, "user-documents", userId);
    await removePrefixFiles(admin, "company-assets", userId);

    // Preserve employer listings but deactivate them before the profile is cascaded away.
    const { data: ownedJobs, error: jobsReadError } = await admin
      .from("jobs")
      .select("id,is_active")
      .eq("employer_id", userId);
    if (jobsReadError) throw new Error("تعذر تأمين عروض العمل المرتبطة بالحساب.");

    if (ownedJobs?.length) {
      const { error: deactivateError } = await admin
        .from("jobs")
        .update({ is_active: false })
        .eq("employer_id", userId);
      if (deactivateError) throw new Error("تعذر إيقاف عروض الشركة قبل حذف الحساب.");
    }

    const { error: deleteError } = await admin.auth.admin.deleteUser(userId);
    if (deleteError) {
      // Restore the previous listing state if Auth deletion did not complete.
      for (const job of ownedJobs || []) {
        await admin.from("jobs").update({ is_active: job.is_active }).eq("id", job.id);
      }
      console.error("Auth user deletion failed:", deleteError.message);
      return json({ error: "لم يكتمل حذف الحساب. لم يتم حذف ملف الدخول؛ حاول لاحقاً أو تواصل مع الدعم." }, 500);
    }

    return json({ success: true, message: "تم حذف الحساب وبياناته وملفاته الخاصة. تم إيقاف عروض الشركة المرتبطة به." });
  } catch (error) {
    console.error("WorkWay account deletion failed:", error);
    return json({ error: error instanceof Error ? error.message : "حدث خطأ أثناء حذف الحساب. لم يتم تأكيد اكتمال العملية." }, 500);
  }
});
