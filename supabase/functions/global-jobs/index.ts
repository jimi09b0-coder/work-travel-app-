import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
};

type UnifiedJob = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  source: string;
  sourceLabel: string;
  postedAt: string | null;
  employmentType: string;
  category: string;
  remote: boolean;
  salary: string | null;
};

const clean = (v: unknown, max = 12000): string => {
  if (Array.isArray(v)) return v.map(x => clean(x, 500)).filter(Boolean).join(", ").slice(0, max);
  if (typeof v !== "string" && typeof v !== "number") return "";
  return String(v).replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim().slice(0, max);
};
const validUrl = (v: unknown): string => {
  try {
    const u = new URL(String(v || ""));
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : "";
  } catch { return ""; }
};
const fetchJson = async (url: string, timeout = 9000): Promise<any> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return await response.json();
  } finally { clearTimeout(timer); }
};
const normalize = (job: Partial<Omit<UnifiedJob, "postedAt">> & { postedAt?: string | number | null }): UnifiedJob | null => {
  const url = validUrl(job.url);
  const title = clean(job.title, 250);
  if (!url || !title) return null;
  return {
    id: clean(job.id || url, 500), title, company: clean(job.company || "Employeur non précisé", 250),
    location: clean(job.location || "Localisation non précisée", 250),
    description: clean(job.description, 1600), url, source: clean(job.source, 60),
    sourceLabel: clean(job.sourceLabel, 80), postedAt: job.postedAt ? (typeof job.postedAt === "number" ? new Date(job.postedAt * 1000).toISOString() : clean(job.postedAt, 80)) : null,
    employmentType: clean(job.employmentType || "Non précisé", 150),
    category: clean(job.category, 180), remote: Boolean(job.remote), salary: clean(job.salary, 150) || null,
  };
};

async function jobicy(): Promise<UnifiedJob[]> {
  const data = await fetchJson("https://jobicy.com/api/jobs?count=200");
  return (Array.isArray(data?.jobs) ? data.jobs : []).map((j: any) => normalize({
    id: "jobicy:" + (j.id || j.url), title: j.jobTitle, company: j.companyName, location: j.jobGeo,
    description: j.jobExcerpt, url: j.url, source: "jobicy", sourceLabel: "Jobicy",
    postedAt: j.pubDate, employmentType: j.jobType, category: j.jobIndustry, remote: true,
    salary: j.annualSalary ? String(j.annualSalary) : "",
  })).filter(Boolean) as UnifiedJob[];
}
async function remotive(): Promise<UnifiedJob[]> {
  const data = await fetchJson("https://remotive.com/api/remote-jobs?limit=100");
  return (Array.isArray(data?.jobs) ? data.jobs : []).map((j: any) => normalize({
    id: "remotive:" + (j.id || j.url), title: j.title, company: j.company_name,
    location: j.candidate_required_location || "Remote / Worldwide", description: j.description,
    url: j.url, source: "remotive", sourceLabel: "Remotive", postedAt: j.publication_date,
    employmentType: j.job_type, category: j.category, remote: true, salary: j.salary,
  })).filter(Boolean) as UnifiedJob[];
}
async function arbeitnow(): Promise<UnifiedJob[]> {
  const data = await fetchJson("https://www.arbeitnow.com/api/job-board-api");
  return (Array.isArray(data?.data) ? data.data : []).map((j: any) => normalize({
    id: "arbeitnow:" + (j.slug || j.url), title: j.title, company: j.company_name,
    location: j.location, description: j.description, url: j.url || (j.slug ? "https://www.arbeitnow.com/jobs/" + j.slug : ""),
    source: "arbeitnow", sourceLabel: "Arbeitnow", postedAt: j.created_at,
    employmentType: j.job_types, category: j.tags, remote: Boolean(j.remote), salary: "",
  })).filter(Boolean) as UnifiedJob[];
}
async function remoteok(): Promise<UnifiedJob[]> {
  const data = await fetchJson("https://remoteok.com/api");
  const rows = Array.isArray(data) ? data.slice(1) : [];
  return rows.map((j: any) => normalize({
    id: "remoteok:" + (j.id || j.slug || j.url), title: j.position,
    company: j.company, location: j.location || "Worldwide / Remote",
    description: j.description, url: j.url || (j.slug ? "https://remoteok.com/remote-jobs/" + j.slug : ""),
    source: "remoteok", sourceLabel: "Remote OK", postedAt: j.date,
    employmentType: j.type, category: j.tags, remote: true,
    salary: j.salary || (j.salary_min || j.salary_max ? String(j.salary_min || "") + " - " + String(j.salary_max || "") : ""),
  })).filter(Boolean) as UnifiedJob[];
}
async function himalayas(): Promise<UnifiedJob[]> {
  const data = await fetchJson("https://himalayas.app/jobs/api?limit=100&offset=0");
  return (Array.isArray(data?.jobs) ? data.jobs : []).map((j: any) => normalize({
    id: "himalayas:" + (j.id || j.slug || j.applicationLink), title: j.title,
    company: j.companyName || j.company, location: j.locationRestrictions || j.location || "Worldwide / Remote",
    description: j.description || j.excerpt, url: j.applicationLink || j.url,
    source: "himalayas", sourceLabel: "Himalayas", postedAt: j.pubDate || j.publishedAt,
    employmentType: j.employmentType || j.type, category: j.categories || j.category,
    remote: true, salary: j.salary || "",
  })).filter(Boolean) as UnifiedJob[];
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET" && req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: corsHeaders });
  try {
    let input: any = {};
    if (req.method === "GET") {
      const u = new URL(req.url);
      input = { q: u.searchParams.get("q") || "", country: u.searchParams.get("country") || "", limit: Number(u.searchParams.get("limit") || 150) };
    } else {
      input = await req.json().catch(() => ({}));
    }
    const limit = Math.min(250, Math.max(1, Number(input.limit) || 150));
    const settled = await Promise.allSettled([jobicy(), remotive(), arbeitnow(), remoteok(), himalayas()]);
    const providers = ["Jobicy", "Remotive", "Arbeitnow", "Remote OK", "Himalayas"];
    const all: UnifiedJob[] = [];
    const providerStatus: Record<string, { ok: boolean; count: number }> = {};
    settled.forEach((result, i) => {
      if (result.status === "fulfilled") {
        providerStatus[providers[i]] = { ok: true, count: result.value.length };
        all.push(...result.value);
      } else providerStatus[providers[i]] = { ok: false, count: 0 };
    });
    const seen = new Set<string>();
    const unique = all.filter(j => {
      const key = (j.title + "|" + j.company + "|" + j.location).toLowerCase().replace(/[^a-z0-9]+/g, "");
      if (seen.has(key)) return false;
      seen.add(key); return true;
    });
    // Interleave providers so one large feed cannot crowd out the others.
    const buckets = ["jobicy", "remotive", "arbeitnow", "remoteok", "himalayas"].map(source => unique.filter(j => j.source === source).slice(0, 100));
    const balanced: UnifiedJob[] = [];
    for (let row = 0; row < 100 && balanced.length < limit; row++) {
      for (const bucket of buckets) if (bucket[row] && balanced.length < limit) balanced.push(bucket[row]);
    }
    const q = clean(input.q, 160).toLowerCase();
    const country = clean(input.country, 100).toLowerCase();
    const terms = q.split(/\s+/).filter((x: string) => x.length > 1);
    const matches = balanced.filter(j => {
      const hay = [j.title, j.company, j.location, j.description, j.category, j.employmentType].join(" ").toLowerCase();
      const qOk = !terms.length || terms.some((term: string) => hay.includes(term));
      const loc = j.location.toLowerCase();
      const countryOk = !country || loc.includes(country) || /worldwide|anywhere|remote/i.test(loc) && j.remote;
      return qOk && countryOk;
    });
    return new Response(JSON.stringify({
      jobs: matches, total: matches.length, providers: providerStatus,
      generatedAt: new Date().toISOString(),
      notice: "Les annonces restent hébergées par leurs sources. Vérifiez leur disponibilité et postulez sur le site d'origine.",
    }), { headers: { ...corsHeaders, "Cache-Control": "public, max-age=300" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Global job search temporarily unavailable", detail: String(error).slice(0, 300) }), { status: 502, headers: corsHeaders });
  }
});