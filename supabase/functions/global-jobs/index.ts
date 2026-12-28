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

function decodeHtmlEntities(value: string): string {
  let decoded = value;
  // Some providers and cached records contain HTML that has been encoded more
  // than once (for example &amp;lt;div&amp;gt;). Decode a bounded number of
  // layers before removing markup so users see readable job descriptions.
  for (let pass = 0; pass < 3; pass++) {
    const next = decoded.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, token: string) => {
      const key = token.toLowerCase();
      if (key === "amp") return "&";
      if (key === "lt") return "<";
      if (key === "gt") return ">";
      if (key === "quot") return '"';
      if (key === "apos") return "'";
      if (key === "nbsp") return " ";
      const numeric = key.startsWith("#x") ? Number.parseInt(key.slice(2), 16) : Number.parseInt(key.slice(1), 10);
      if (!Number.isFinite(numeric) || numeric < 0 || numeric > 0x10ffff) return " ";
      try { return String.fromCodePoint(numeric); } catch { return " "; }
    });
    if (next === decoded) break;
    decoded = next;
  }
  return decoded;
}
const clean = (v: unknown, max = 12000): string => {
  if (Array.isArray(v)) return v.map(x => clean(x, 500)).filter(Boolean).join(", ").slice(0, max);
  if (typeof v !== "string" && typeof v !== "number") return "";
  return decodeHtmlEntities(String(v))
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<\/?[a-z][^>]*>/gi, " ")
    .replace(/\s+/g, " ").trim().slice(0, max);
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
const cacheUrl = Deno.env.get("SUPABASE_URL") || "";
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const memoryCache = new Map<string, { payload: any; expiresAt: number }>();
const inFlight = new Map<string, Promise<any>>();
// The UI consumes at most 100 jobs per provider. Persist only that useful window
// so oversized feeds cannot exceed PostgREST request-body limits (e.g. PGRST102).
function cacheableProviderPayload(payload: any): any {
  return Array.isArray(payload) ? payload.slice(0, 100) : payload;
}

async function cachedProvider(name: string, ttlMs: number, loader: () => Promise<any>): Promise<any> {
  const now = Date.now();
  const local = memoryCache.get(name);
  if (local && local.expiresAt > now) return local.payload;
  if (inFlight.has(name)) return await inFlight.get(name)!;
  const task = (async () => {
    if (cacheUrl && serviceKey) {
      try {
        const read = await fetch(cacheUrl + "/rest/v1/job_feed_cache?provider=eq." + encodeURIComponent(name) + "&select=payload,fetched_at", {
          headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey, Accept: "application/json" },
        });
        if (read.ok) {
          const rows = await read.json();
          const row = Array.isArray(rows) ? rows[0] : null;
          const age = row?.fetched_at ? now - new Date(row.fetched_at).getTime() : Infinity;
          if (row?.payload && age >= 0 && age < ttlMs) {
            memoryCache.set(name, { payload: row.payload, expiresAt: now + Math.max(1000, ttlMs - age) });
            return row.payload;
          }
        }
      } catch (error) { console.warn("Job feed cache read failed:", name, String(error)); }
    }
    const payload = await loader();
    memoryCache.set(name, { payload, expiresAt: now + ttlMs });
    if (cacheUrl && serviceKey) {
      try {
        const write = await fetch(cacheUrl + "/rest/v1/job_feed_cache", {
          method: "POST",
          headers: {
            apikey: serviceKey, Authorization: "Bearer " + serviceKey,
            "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal",
          },
          body: JSON.stringify({ provider: name, payload: cacheableProviderPayload(payload), fetched_at: new Date().toISOString() }),
        });
        if (!write.ok) console.warn("Job feed cache write failed:", name, write.status);
      } catch (error) { console.warn("Job feed cache write failed:", name, String(error)); }
    }
    return payload;
  })();
  inFlight.set(name, task);
  try { return await task; } finally { inFlight.delete(name); }
}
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
const adzunaCountryCodes: Record<string, string> = {
  algeria: "dz", australia: "au", austria: "at", belgium: "be", brazil: "br",
  canada: "ca", germany: "de", france: "fr", india: "in", ireland: "ie",
  italy: "it", mexico: "mx", netherlands: "nl", newzealand: "nz", poland: "pl",
  singapore: "sg", southafrica: "za", spain: "es", switzerland: "ch",
  unitedarabemirates: "ae", unitedkingdom: "gb", unitedstates: "us"
};
function normalizedCountryKey(value: string): string {
  return clean(value, 100).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
}
const countryAliases: Record<string, string> = {
  usa:"unitedstates", unitedstatesofamerica:"unitedstates", uk:"unitedkingdom",
  deutschland:"germany", allemagne:"germany", espana:"spain", espagne:"spain",
  belgique:"belgium", italie:"italy", paysbas:"netherlands", hollande:"netherlands",
  etatsunis:"unitedstates", etatsunisamerique:"unitedstates", suisse:"switzerland",
  australie:"australia", algerie:"algeria", maroc:"morocco",
  emirats:"unitedarabemirates", emiratsarabesunis:"unitedarabemirates",
  arabiesaoudite:"saudiarabia", afriquedusud:"southafrica",
  japon:"japan", inde:"india", irlande:"ireland", suede:"sweden", norvege:"norway",
  "الجزائر":"algeria", "المغرب":"morocco", "فرنسا":"france",
  "ألمانيا":"germany", "المانيا":"germany", "إسبانيا":"spain", "اسبانيا":"spain",
  "بلجيكا":"belgium", "إيطاليا":"italy", "ايطاليا":"italy", "هولندا":"netherlands",
  "سويسرا":"switzerland", "كندا":"canada", "أستراليا":"australia",
  "المملكة المتحدة":"unitedkingdom", "بريطانيا":"unitedkingdom",
  "الولايات المتحدة":"unitedstates", "الإمارات":"unitedarabemirates",
  "السعودية":"saudiarabia", "الهند":"india", "اليابان":"japan"
};
const countryNamesByCode: Record<string, string[]> = {
  dz:["algeria","algerie","الجزائر"], au:["australia","australie","أستراليا"],
  at:["austria","autriche"], be:["belgium","belgique","بلجيكا"],
  br:["brazil","bresil"], ca:["canada","كندا"], de:["germany","deutschland","allemagne","ألمانيا","المانيا"],
  fr:["france","فرنسا"], in:["india","inde","الهند"], ie:["ireland","irlande"],
  it:["italy","italie","إيطاليا","ايطاليا"], mx:["mexico","mexique"],
  nl:["netherlands","holland","paysbas","هولندا"], nz:["new zealand","nouvelle zelande"],
  pl:["poland","pologne"], sg:["singapore","singapour"], za:["south africa","afrique du sud"],
  es:["spain","espana","espagne","إسبانيا","اسبانيا"], ch:["switzerland","suisse","سويسرا"],
  ae:["united arab emirates","uae","emiratsarabesunis","الإمارات"],
  gb:["united kingdom","uk","royaumeuni","المملكة المتحدة","بريطانيا"],
  us:["united states","usa","etatsunis","الولايات المتحدة"]
};
function countryCode(value: string): string {
  const raw = clean(value, 100).toLowerCase().trim();
  const key = normalizedCountryKey(raw);
  const canonical = countryAliases[raw] || countryAliases[key] || key;
  return adzunaCountryCodes[canonical] || "";
}
function countryMatches(location: string, requested: string): boolean {
  const code = countryCode(requested);
  const raw = clean(requested, 100).toLowerCase().trim();
  const canonical = countryAliases[raw] || countryAliases[normalizedCountryKey(raw)] || normalizedCountryKey(raw);
  const locationRaw = clean(location, 250).toLowerCase();
  const hay = normalizedCountryKey(location);
  const candidates = code ? (countryNamesByCode[code] || []) : [canonical, raw];
  return candidates.some(name => {
    const candidate = String(name).toLowerCase();
    const term = normalizedCountryKey(candidate);
    // Preserve Arabic text for direct matching; the Latin normalizer intentionally
    // removes non-Latin characters and must not make Arabic country names invisible.
    const arabicName = /[\u0600-\u06ff]/.test(candidate);
    return (term.length > 1 && hay.includes(term)) || (arabicName && locationRaw.includes(candidate));
  });
}
async function adzuna(q: string, country: string): Promise<UnifiedJob[]> {
  const appId = Deno.env.get("ADZUNA_APP_ID") || "";
  const appKey = Deno.env.get("ADZUNA_APP_KEY") || "";
  const code = countryCode(country);
  if (!appId || !appKey || !code || !q) return [];
  const url = new URL("https://api.adzuna.com/v1/api/jobs/" + code + "/search/1");
  url.search = new URLSearchParams({ app_id: appId, app_key: appKey, results_per_page: "50", what: q, "content-type": "application/json" }).toString();
  const data = await fetchJson(url.toString(), 11000);
  return (Array.isArray(data?.results) ? data.results : []).map((j: any) => normalize({
    id: "adzuna:" + j.id, title: j.title, company: j.company?.display_name || j.company,
    location: j.location?.display_name || country, description: j.description,
    url: j.redirect_url, source: "adzuna", sourceLabel: "Adzuna", postedAt: j.created,
    employmentType: j.contract_type || j.contract_time, category: j.category?.label,
    remote: /remote|work from home/i.test([j.title,j.description,j.location?.display_name].join(" ")),
    salary: j.salary_min || j.salary_max ? [j.salary_min,j.salary_max].filter(Boolean).join(" - ") : ""
  })).filter(Boolean) as UnifiedJob[];
}
async function jooble(q: string, country: string): Promise<UnifiedJob[]> {
  const raw = Deno.env.get("JOOBLE_API_KEYS_JSON") || "";
  const singleKey = Deno.env.get("JOOBLE_API_KEY") || "";
  let keys: Record<string,string> = {};
  try { keys = raw ? JSON.parse(raw) : {}; } catch { console.warn("Invalid JOOBLE_API_KEYS_JSON"); }
  const key = keys[countryCode(country)] || keys[country.toLowerCase()] || singleKey;
  if (!key || !q || !country) return [];
  const response = await fetch("https://jooble.org/api/" + encodeURIComponent(key), {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ keywords: q, location: country, page: "1", ResultOnPage: "50", companysearch: false }),
    signal: AbortSignal.timeout(11000)
  });
  if (!response.ok) throw new Error("Jooble HTTP " + response.status);
  const data = await response.json();
  return (Array.isArray(data?.jobs) ? data.jobs : []).map((j: any) => normalize({
    id: "jooble:" + (j.id || j.link), title: j.title, company: j.company,
    location: j.location || country, description: j.snippet, url: j.link,
    source: "jooble", sourceLabel: "Jooble", postedAt: j.updated,
    employmentType: j.type, category: "", remote: /remote|worldwide/i.test([j.title,j.location,j.snippet].join(" ")),
    salary: j.salary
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
    const query = clean(input.q, 160);
    const requestedCountry = clean(input.country, 100);
    const settled = await Promise.allSettled([
      cachedProvider("jobicy", 60 * 60 * 1000, jobicy),
      cachedProvider("remotive", 6 * 60 * 60 * 1000, remotive),
      cachedProvider("arbeitnow", 60 * 60 * 1000, arbeitnow),
      cachedProvider("remoteok", 60 * 60 * 1000, remoteok),
      cachedProvider("himalayas", 60 * 60 * 1000, himalayas),
      adzuna(query, requestedCountry),
      jooble(query, requestedCountry)
    ]);
    const providers = ["Jobicy", "Remotive", "Arbeitnow", "Remote OK", "Himalayas", "Adzuna", "Jooble"];
    const all: UnifiedJob[] = [];
    const providerStatus: Record<string, { ok: boolean; count: number; error?: string; skipped?: string }> = {};
    settled.forEach((result, i) => {
      if (result.status === "fulfilled") {
        providerStatus[providers[i]] = { ok: true, count: result.value.length };
        all.push(...result.value);
      } else {
        const reason = result.reason instanceof Error ? result.reason.message : "Provider unavailable";
        const safeReason = /^(?:HTTP|Jooble HTTP) \d{3}$/.test(reason) ? reason : "Provider unavailable";
        console.warn("Job provider failed:", providers[i], safeReason);
        providerStatus[providers[i]] = { ok: false, count: 0, error: safeReason };
      }
    });
    if (!query || !requestedCountry) {
      providerStatus.Adzuna = { ok: false, count: 0, skipped: "keyword_and_country_required" };
      providerStatus.Jooble = { ok: false, count: 0, skipped: "keyword_and_country_required" };
    } else {
      const adzunaConfigured = Boolean(Deno.env.get("ADZUNA_APP_ID") && Deno.env.get("ADZUNA_APP_KEY"));
      if (!adzunaConfigured) providerStatus.Adzuna = { ok: false, count: 0, skipped: "credentials_not_configured" };
      else if (!countryCode(requestedCountry)) providerStatus.Adzuna = { ok: false, count: 0, skipped: "country_not_supported" };
      let joobleKeys: Record<string, string> = {};
      try {
        const rawKeys = Deno.env.get("JOOBLE_API_KEYS_JSON") || "";
        joobleKeys = rawKeys ? JSON.parse(rawKeys) : {};
      } catch { /* jooble() reports an unavailable provider without exposing secrets */ }
      const joobleConfigured = Boolean(joobleKeys[countryCode(requestedCountry)] || joobleKeys[requestedCountry.toLowerCase()] || Deno.env.get("JOOBLE_API_KEY"));
      if (!joobleConfigured) providerStatus.Jooble = { ok: false, count: 0, skipped: "credentials_not_configured" };
    }
    const seen = new Set<string>();
    const unique = all.filter(j => {
      const key = (j.title + "|" + j.company + "|" + j.location).toLowerCase().replace(/[^a-z0-9]+/g, "");
      if (seen.has(key)) return false;
      seen.add(key); return true;
    });
    // Interleave providers so one large feed cannot crowd out the others.
    const buckets = ["jobicy", "remotive", "arbeitnow", "remoteok", "himalayas", "adzuna", "jooble"].map(source => unique.filter(j => j.source === source).slice(0, 100));
    const balanced: UnifiedJob[] = [];
    // Keep a broad candidate pool before location filtering. Otherwise jobs for
    // a requested country can be crowded out by unrelated countries.
    for (let row = 0; row < 100; row++) {
      for (const bucket of buckets) if (bucket[row]) balanced.push(bucket[row]);
    }
    const q = clean(input.q, 160).toLowerCase();
    const country = clean(input.country, 100).toLowerCase();
    const terms = q.split(/\s+/).filter((x: string) => x.length > 1);
    // Arabic and French specialty searches must match the English-language
    // job feeds too, especially for agriculture and seasonal farm work.
    const specialtyAliases: Record<string, string[]> = {
      "عامل زراعي": ["farm worker", "agricultural worker", "farmhand", "ouvrier agricole", "saisonnier agricole"],
      "مساعد زراعي": ["farm assistant", "agricultural assistant", "aide agricole"],
      "فلاحة": ["agriculture", "farming", "farm", "agricole"],
      "زراعة": ["agriculture", "farming", "agricultural", "agricole"],
      "حصاد": ["harvest", "harvesting", "harvest worker", "récolte"],
      "قطف الفواكه": ["fruit picker", "fruit picking", "fruit harvest", "cueilleur de fruits"],
      "مزارع": ["farmer", "farm worker", "agriculteur"],
      "تربية المواشي": ["livestock", "livestock worker", "animal husbandry", "élevage"],
      "دواجن": ["poultry", "poultry worker", "volaille"],
      "سائق جرار": ["tractor driver", "farm tractor", "conducteur de tracteur"],
      "بيوت محمية": ["greenhouse", "greenhouse worker", "serre"],
      "الري والسقي": ["irrigation", "irrigation worker", "irrigation agricole"],
      "فرز وتعبئة": ["sorting packing", "packing worker", "packhouse", "conditionnement"],
      "بستان": ["orchard worker", "orchard", "fruit farm", "verger"]
    };
    const aliases = Object.entries(specialtyAliases)
      .filter(([phrase]) => q.includes(phrase))
      .flatMap(([, values]) => values.map(value => value.toLowerCase()));
    const searchTerms = [...terms, ...aliases];
    const matches = balanced.filter(j => {
      const hay = [j.title, j.company, j.location, j.description, j.category, j.employmentType].join(" ").toLowerCase();
      const qOk = !searchTerms.length || searchTerms.some((term: string) => hay.includes(term));
      const countryOk = !country || countryMatches(j.location, country) || /worldwide|anywhere|remote/i.test(j.location) && j.remote;
      return qOk && countryOk;
    });
    return new Response(JSON.stringify({
      jobs: matches.slice(0, limit), total: matches.length, providers: providerStatus,
      generatedAt: new Date().toISOString(),
      notice: "Les annonces restent hébergées par leurs sources. Vérifiez leur disponibilité et postulez sur le site d'origine.",
    }), { headers: { ...corsHeaders, "Cache-Control": "public, max-age=300" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Global job search temporarily unavailable", detail: String(error).slice(0, 300) }), { status: 502, headers: corsHeaders });
  }
});