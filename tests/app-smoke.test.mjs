import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [html, app, sw, globalJobs, manifest, css] = await Promise.all([
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../app.js", import.meta.url), "utf8"),
  readFile(new URL("../sw.js", import.meta.url), "utf8"),
  readFile(new URL("../supabase/functions/global-jobs/index.ts", import.meta.url), "utf8"),
  readFile(new URL("../manifest.webmanifest", import.meta.url), "utf8"),
  readFile(new URL("../style.css", import.meta.url), "utf8")
]);

test("main app entry point and primary sections exist", () => {
  assert.match(html, /<script src="app\.js\?v=/);
  assert.doesNotMatch(html, /<script type="module" src="app\.js/);
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
  for (const id of ["home", "offres", "voyage", "compte"]) {
    assert.ok(html.includes('id="' + id + '"'), "Missing main section: " + id);
  }
});

test("every inline event handler can reach its app function globally", () => {
  const handlers = [...html.matchAll(/\bon(?:click|change|submit)\s*=\s*(["'])(.*?)\1/gs)]
    .map(match => match[2]);
  const names = new Set(handlers.flatMap(handler =>
    [...handler.matchAll(/\b([A-Za-z_$][\w$]*)\s*\(/g)].map(match => match[1])
  ));
  for (const name of names) {
    if (!new RegExp("function\\s+" + name + "\\s*\\(").test(app)) continue;
    assert.match(app, new RegExp("window\\." + name + "\\s*="),
      "Inline event handler cannot access " + name + " on window");
  }
});
test("mobile navigation targets existing app sections", () => {
  assert.match(html, /class="mobile-app-nav"/);
  for (const target of ['href="#home"', 'href="#offres"', 'href="#voyage"', 'href="#compte"']) {
    assert.ok(html.includes(target), "Missing mobile navigation target: " + target);
  }
});

test("guided steps are translated into Arabic, French and English", () => {
  for (const key of [
    "direct_steps_title", "direct_step_account", "direct_step_jobs",
    "direct_step_apply", "direct_step_travel", "direct_step_dashboard"
  ]) {
    const occurrences = app.split(key + ":").length - 1;
    assert.equal(occurrences, 3, key + " should have one translation per language");
    assert.ok(html.includes('data-i18n="' + key + '"'), "Missing UI binding for " + key);
  }
});

test("core interactive features are present", () => {
  for (const marker of [
    "function toggleFavoritesOnly", "function toggleFavorite",
    "function openApplicationForm", "function renderDashboard",
    "function translateSectorHub", "workwayAskAssistant"
  ]) {
    assert.ok(app.includes(marker), "Missing core feature: " + marker);
  }
});

test("global job search and AI assistant have bounded network waits", () => {
  const assistantStart = app.indexOf("window.workwayAskAssistant =");
  const assistantEnd = app.indexOf("async function populateFilters", assistantStart);
  const assistant = app.slice(assistantStart, assistantEnd);
  assert.match(assistant, /withUiTimeout\([\s\S]*?workway-assistant/);
  assert.match(assistant, /25000/);
  const feedStart = app.indexOf("async function searchJobicyJobs");
  const feedEnd = app.indexOf("function normalizeSmartText", feedStart);
  const feed = app.slice(feedStart, feedEnd);
  assert.match(feed, /withUiTimeout\([\s\S]*?global-jobs/);
  assert.match(feed, /20000/);
});

test("assistant UI has accessible controls", () => {
  for (const id of ["wwHelpRoot", "wwHelpPanel", "wwHelpForm", "wwHelpInput", "wwHelpMessages"]) {
    assert.ok(html.includes('id="' + id + '"'), "Missing assistant element: " + id);
  }
  assert.match(html, /aria-live="polite"/);
});

test("mobile and Pydroid builds invalidate stale JavaScript and CSS assets", async () => {
  assert.match(html, /app\.js\?v=20261229-06/);
  assert.match(html, /style\.css\?v=20261229-04/);
  assert.match(sw, /CACHE_NAME\s*=\s*["']workway-smart-v76["']/);
  const server = await readFile(new URL("../py3_server.py", import.meta.url), "utf8");
  assert.match(server, /Cache-Control.*no-store, no-cache, must-revalidate/);
  assert.match(server, /Pragma.*no-cache/);
});

test("sector localization fallback is defined before app.js and survives stale bundles", () => {
  const guard = html.indexOf("window.localizeSectorTerm = window.localizeSectorTerm || function");
  const appScript = html.indexOf('<script src="app.js?v=');
  assert.ok(guard >= 0 && appScript > guard, "Localization guard must load before app.js");
  assert.match(html, /window\.__WORKWAY_SECTOR_TRANSLATIONS__\s*\|\|\s*\{\}/);
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
  assert.match(sw, /workway-smart-v76/);
});

test("offline cache has a version and core entry point", () => {
  assert.match(sw, /CACHE_NAME\s*=\s*["']workway-smart-v\d+["']/);
  assert.match(sw, /"\.\/index\.html"/);
  assert.match(sw, /"\.\/app\.js"/);
});

test("client bundle does not contain a literal OpenAI secret key", () => {
  assert.doesNotMatch(app, /sk-[A-Za-z0-9_-]{20,}/);
});

test("external job portals open separately without replacing WorkWay", () => {
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
  const portalFunction = app.slice(app.indexOf("function openGlobalJobPortal"), app.indexOf("window.openGlobalJobPortal = openGlobalJobPortal;"));
  assert.ok(portalFunction.includes('window.open(url, "_blank", "noopener,noreferrer")'));
  assert.ok(!portalFunction.includes("window.location.assign(url)"));
  for (const portal of ["Google", "Jooble", "Glassdoor", "RemoteOK", "WeWorkRemotely", "Wellfound", "Jobicy", "UNJobs", "ReliefWeb", "Devex", "JobBankCanada", "FranceTravail", "Bayt", "GulfTalent", "Naukri", "Reed", "Careerjet", "Adzuna", "USAJobs", "Bundesagentur"]) {
    assert.ok(app.includes(portal + ":"), "Missing external job portal: " + portal);
  }
});

test("Android APK workflow prepares and verifies a complete build", async () => {
  const workflow = await readFile(new URL("../.github/workflows/build-android-apk.yml", import.meta.url), "utf8");
  for (const asset of ["index.html", "app.js", "style.css", "supabase-config.js", "manifest.webmanifest", "sw.js", "offline.html"]) {
    assert.ok(workflow.includes(asset), "Android package is missing " + asset);
  }
  assert.match(workflow, /gradle\/actions\/setup-gradle@v4/);
  assert.match(workflow, /assembleDebug --no-daemon/);
  assert.match(workflow, /APK=android\/app\/build\/outputs\/apk\/debug\/app-debug\.apk[\s\S]*?test -s "\$APK"[\s\S]*?unzip -t "\$APK"[\s\S]*?AndroidManifest\.xml/);
});

test("sector specialty searches are localized for Arabic, French and English", () => {
  assert.match(app, /"عامل زراعي":\{ar:"عامل زراعي",fr:"ouvrier agricole",en:"farm worker"\}/);
  assert.match(app, /"Chef de rang":\{ar:"Chef de rang",fr:"chef de rang",en:"head waiter"\}/);
  assert.match(app, /function localizeSectorTerm\(term,lang\)/);
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
  assert.match(app, /activeSectorBaseTerm\?window\.localizeSectorTerm\(activeSectorBaseTerm,getLanguage\(\)\)/);
  assert.match(app, /window\.localizeSectorTerm=localizeSectorTerm/);
});

test("signed Android release workflow requires private signing secrets and verifies outputs", async () => {
  const workflow = await readFile(new URL("../.github/workflows/build-android-signed.yml", import.meta.url), "utf8");
  for (const secret of ["ANDROID_KEYSTORE_BASE64", "ANDROID_KEYSTORE_PASSWORD", "ANDROID_KEY_ALIAS", "ANDROID_KEY_PASSWORD"]) {
    assert.ok(workflow.includes(secret), "Missing signing secret contract: " + secret);
  }
  assert.match(workflow, /apksigner.*verify/);
  assert.match(workflow, /jarsigner -verify/);
  assert.match(workflow, /WorkWay-Smart-Signed-Android-Release/);
});


test("company conversations are fetched by participant pair, not from a global message slice", () => {
  const start = app.indexOf("async function openCompanyThread(peerId)");
  const end = app.indexOf("\nasync function hasApplied", start);
  assert.ok(start >= 0 && end > start, "Company conversation handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /\.or\(conversationFilter\)/);
  assert.match(handler, /and\(sender_id\.eq\./);
  assert.match(handler, /\.is\('read_at',null\)/);
  assert.doesNotMatch(handler, /\.limit\(300\)/);
});

test("external job search ignores stale responses and removes duplicate listings", () => {
  assert.match(app, /let jobicySearchSequence = 0/);
  assert.match(app, /const requestId = \+\+jobicySearchSequence/);
  assert.ok((app.match(/if \(requestId !== jobicySearchSequence\) return;/g) || []).length >= 2);
  assert.match(app, /function dedupeJobicyItems\(items\)/);
  assert.match(app, /parsed\.search = ""/);
  assert.match(app, /parsed\.hash = ""/);
  assert.match(app, /keys\.some\(key => seen\.has\(key\)\)/);
  assert.match(app, /job:" \+ identity/);
  assert.match(app, /return \(Array\.isArray\(items\) \? items : \[\]\)\.filter\(job =>/);
});


test("company messaging RLS migration preserves participant checks and caches auth.uid per statement", async () => {
  const migration = await readFile(new URL("../supabase/migrations/20261205014217_optimize_company_messages_rls_auth_uid.sql", import.meta.url), "utf8");
  assert.match(migration, /candidate can contact employer and participants can reply/);
  assert.match(migration, /participants can read company messages/);
  assert.match(migration, /recipient can mark message read/);
  assert.ok((migration.match(/\(select auth\.uid\(\)\)/g) || []).length >= 5);
  assert.match(migration, /p\.role = 'employer'/);
  assert.match(migration, /prior\.sender_id = company_messages\.recipient_id/);
});


test("global job descriptions decode nested HTML entities and remove markup", async () => {
  const source = await readFile(new URL("../supabase/functions/global-jobs/index.ts", import.meta.url), "utf8");
  assert.ok(source.includes("function decodeHtmlEntities(value: string)"));
  assert.ok(source.includes("for (let pass = 0; pass < 3; pass++)"));
  assert.ok(source.includes('if (key === "amp") return "&";'));
  assert.ok(source.includes('if (key === "lt") return "<";'));
  assert.ok(source.includes('replace(/<\\/?[a-z][^>]*>/gi, " ")'));
  assert.ok(source.includes("decodeHtmlEntities(String(v))"));
});

test("global job search invokes the multi-provider aggregator", () => {
  const start = app.indexOf("async function searchJobicyJobs(query)");
  const end = app.indexOf("window.searchJobicyJobs = searchJobicyJobs;", start);
  const handler = app.slice(start, end);
  assert.match(handler, /supabase\.functions\.invoke\("global-jobs"/);
  assert.match(handler, /limit: 250/);
  assert.match(handler, /q: searchPhrase, country: selectedCountry/);
  assert.match(handler, /sourceHome = \(\{jobicy:/);
  assert.match(handler, /sourceLabel: job\.sourceLabel/);
  assert.match(handler, /const sourceHome = \(\{jobicy:/);
  assert.match(handler, /remoteok:"https:\/\/remoteok\.com\//);
  assert.match(handler, /himalayas:"https:\/\/himalayas\.app\//);
  assert.match(handler, /Complete the application on the source website/);
});

test("external job listings expose expandable in-app details and clearly route applications to the source", () => {
  const start = app.indexOf("async function searchJobicyJobs(query)");
  const end = app.indexOf("\nwindow.searchJobicyJobs = searchJobicyJobs;", start);
  assert.ok(start >= 0 && end > start, "External job search handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /const fullDescription = String\(job\.jobExcerpt \|\| ""\)/);
  assert.match(handler, /slice\(0,8000\)/);
  assert.match(handler, /data-external-detail-toggle/);
  assert.match(handler, /aria-controls="externalJobDetails-/);
  assert.match(handler, /details\.hidden = !opening/);
  assert.match(handler, /button\.setAttribute\("aria-expanded", String\(opening\)\)/);
  assert.match(handler, /Postuler sur/);
  assert.match(handler, /التقديم عبر/);
  assert.match(handler, /Complete the application on the source website, not inside WorkWay/);
  assert.match(handler, /safeExternalUrl\(job\.url\)/);
  assert.match(handler, /target="_blank" rel="noopener noreferrer"/);
});

test("remote search separates location from keywords and expands multilingual job terms", () => {
  const start = app.indexOf("async function searchJobicyJobs(query)");
  const end = app.indexOf("window.searchJobicyJobs = searchJobicyJobs;", start);
  assert.ok(start >= 0 && end > start, "Remote job search handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /const searchPhrase = keywordWithoutCountry\.trim\(\)/);
  assert.match(handler, /const locationWords = normalizedCountryKey\(selectedCity\)/);
  assert.match(handler, /const termAliases =/);
  for (const term of ["farmworker", "cleaner", "driver", "waiter", "nurse", "warehouse"]) {
    assert.ok(handler.includes(term), "Missing cross-language job alias: " + term);
  }
  assert.match(handler, /const matchesKeyword = job => !expandedTerms\.length \|\| expandedTerms\.some/);
  assert.match(handler, /geo\.includes\("anywhere"\).*geo\.includes\("worldwide"\).*geo\.includes\("remote"\)/);
});



test("unverified internal job cards are visibly labeled as demo and cannot imply direct applications", () => {
  const start = app.indexOf("function displayJobs(list = jobs)");
  const end = app.indexOf("\nasync function showJob(id)", start);
  assert.ok(start >= 0 && end > start, "Job card renderer must exist");
  const renderer = app.slice(start, end);
  assert.match(renderer, /job-activity-badge/);
  assert.match(renderer, /إعلان تجريبي — التقديم غير متاح/);
  assert.match(renderer, /Demo listing — applications unavailable/);
  assert.match(renderer, /Annonce de démonstration — candidature indisponible/);
  assert.match(renderer, /j\.employer_id && j\.profiles\?\.company_name/);
});

test("unverified seeded listings cannot accept in-app applications", () => {
  const start = app.indexOf("async function showJob(id)");
  const end = app.indexOf("\nasync function showCompanyProfile", start);
  assert.ok(start >= 0 && end > start, "Job details handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /const hasVerifiedEmployer = Boolean\(j\.employer_id && j\.profiles\?\.company_name\)/);
  assert.match(handler, /!hasVerifiedEmployer \?/);
  assert.match(handler, /Demo listing: no verified employer is linked/);
  assert.match(handler, /إعلان تجريبي/);
});


test("directly opened job details also load the public employer profile before enabling apply", () => {
  const start = app.indexOf("async function showJob(id)");
  const end = app.indexOf("\nasync function showCompanyProfile", start);
  assert.ok(start >= 0 && end > start, "Job details handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /if \(j\.employer_id\)/);
  assert.match(handler, /rpc\(\s*"get_company_public_profile"/);
  assert.match(handler, /j = \{\.\.\.j, profiles: company\?\.company_name \? company : null\}/);
  assert.match(handler, /profiles: null/);
});

test("application submission re-verifies the employer before copying a CV or inserting an application", () => {
  const start = app.indexOf("async function applyJob(e, id)");
  const end = app.indexOf("\nfunction openAccount", start);
  assert.ok(start >= 0 && end > start, "Application handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /select\("id,title,is_active,employer_id"\)/);
  assert.match(handler, /if \(!job\.employer_id\)/);
  assert.match(handler, /rpc\("get_company_public_profile"/);
  assert.match(handler, /!employer\?\.company_name/);
  assert.ok(handler.indexOf("!employer?.company_name") < handler.indexOf('storage.from("cvs").copy'));
  assert.ok(handler.indexOf("!employer?.company_name") < handler.indexOf('from("applications").insert'));
});


test("duplicate application lookup fails closed on database errors", () => {
  const start = app.indexOf("async function hasApplied(jobId, userId)");
  const end = app.indexOf("\n\nasync function openApplicationForm", start);
  assert.ok(start >= 0 && end > start, "Duplicate application helper must exist");
  const helper = app.slice(start, end);
  assert.match(helper, /if \(error\) throw new Error/);
  assert.doesNotMatch(helper, /if \(error\) return false/);
});


test("public job cards load verified employer profiles for signed-out visitors", () => {
  const start = app.indexOf("async function loadJobs()");
  const end = app.indexOf("window.forgotPassword", start);
  assert.ok(start >= 0 && end > start, "Job loader must exist");
  const loader = app.slice(start, end);
  assert.ok(loader.includes("Promise.all(employerIds.map"));
  assert.ok(loader.includes("Array.isArray(result) ? result[0] : result"));
  assert.ok(!loader.includes("const viewer = await currentUser()"));
  assert.ok(!loader.includes("companyProfiles = viewer"));
  assert.ok(loader.includes("company?.company_name ? company : null"));
});


test("application submission catches network and database exceptions and restores the submit button", () => {
  const start = app.indexOf("async function applyJob(e, id)");
  const end = app.indexOf("function openAccount(", start);
  assert.ok(start >= 0 && end > start, "Application submission handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /try \{/);
  assert.match(handler, /catch \(error\)/);
  assert.match(handler, /finally \{/);
  assert.match(handler, /submitButton\.disabled = true/);
  assert.match(handler, /submitButton\.disabled = false/);
  assert.match(handler, /لم نؤكد إرسال الطلب/);
});


test("job details remain visible when the existing-application status lookup fails", () => {
  const start = app.indexOf("async function showJob(id)");
  const end = app.indexOf("\nasync function showCompanyProfile", start);
  assert.ok(start >= 0 && end > start, "Job details handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /try \{\s*const alreadyApplied = await hasApplied/);
  assert.match(handler, /existing application status could not be checked/i);
  assert.match(handler, /You can still review the job/);
  assert.match(handler, /will be checked again before submission/);
});


test("help assistant falls back to localized guidance when AI is unavailable", () => {
  const start = html.indexOf("async function askAssistant(question)");
  const end = html.indexOf('form.addEventListener("submit"', start);
  assert.ok(start >= 0 && end > start, "Help assistant submit handler must exist");
  const handler = html.slice(start, end);
  assert.match(handler, /pending\.textContent=answer\(q\)/);
  assert.match(handler, /needsLogin/);
  assert.match(handler, /temporarily unavailable|indisponible|تعذر الوصول/);
});

test("AI assistant sends requests only with an authenticated Supabase session", async () => {
  const config = await readFile(new URL("../supabase-config.js", import.meta.url), "utf8");
  assert.match(config, /https:\/\/[a-z0-9]+\.supabase\.co/);
  const start = app.indexOf("window.workwayAskAssistant = async function(question, language)");
  const end = app.indexOf("\n};", start);
  assert.ok(start >= 0 && end > start, "AI assistant bridge must exist");
  const bridge = app.slice(start, end);
  assert.match(bridge, /supabase\.auth\.getSession\(\)/);
  assert.match(bridge, /if \(sessionError \|\| !session\)/);
  assert.match(bridge, /supabase\.functions\.invoke\("workway-assistant"/);
  assert.match(bridge, /question: String\(question \|\| ""\)\.trim\(\)\.slice\(0, 1200\)/);
  assert.doesNotMatch(bridge, /OPENAI_API_KEY|sk-[A-Za-z0-9_-]{20,}/);
});

test("tracked AI Edge Function authenticates users and keeps the OpenAI key server-side", async () => {
  const source = await readFile(new URL("../supabase/functions/workway-assistant/index.ts", import.meta.url), "utf8");
  assert.match(source, /Authorization/);
  assert.match(source, /auth\.getUser\(token\)/);
  assert.match(source, /Deno\.env\.get\("OPENAI_API_KEY"\)/);
  assert.match(source, /api\.openai\.com\/v1\/responses/);
  assert.match(source, /max_output_tokens: 650/);
  assert.match(source, /slice\(0, 1200\)/);
  assert.match(source, /response\.status === 429/);
  assert.doesNotMatch(source, /sk-[A-Za-z0-9_-]{20,}/);
});


test("CV upload accepts files up to 20 MB and keeps the bucket private", () => {
  assert.match(app, /file\.size > 20 \* 1024 \* 1024/);
  assert.match(app, /CV doit faire moins de 20 Mo/);
  assert.match(app, /storage\.from\("cvs"\)\.upload/);
  assert.match(app, /createSignedUrl\(path, 60\)/);
});

test("employer approval seeds the verified public company profile from the submitted request", async () => {
  const migration = await readFile(new URL("../supabase/migrations/20261205230000_seed_company_profile_on_employer_approval.sql", import.meta.url), "utf8");
  assert.match(migration, /private\.is_admin\(\)/);
  assert.match(migration, /for update/);
  assert.match(migration, /current_status <> 'pending'/);
  assert.match(migration, /company_name = coalesce\(nullif\(trim\(company_name\)/);
  assert.match(migration, /request_company_name/);
  assert.match(migration, /company_phone = coalesce/);
  assert.match(migration, /company_website = coalesce/);
  assert.match(migration, /company_description = coalesce/);
  assert.match(migration, /if not found then/);
});

test("admin dashboard is localized and does not silently display failed database counts as zero", () => {
  const start = app.indexOf("async function renderAdminPanel(){");
  const end = app.indexOf("\nasync function reviewEmployerRequest", start);
  assert.ok(start >= 0 && end > start, "Admin dashboard must exist");
  const panel = app.slice(start, end);
  for (const label of ["مركز إدارة WorkWay", "WorkWay control centre", "Centre de contrôle WorkWay"]) {
    assert.ok(panel.includes(label), "Missing localized admin dashboard label: " + label);
  }
  assert.match(panel, /const failed = results\.find\(result => result\.error\)/);
  assert.match(panel, /if \(failed\)/);
  assert.match(panel, /requestResult\.data \|\| \[\]/);
  assert.match(panel, /Number\(request\.id\)/);
  assert.doesNotMatch(panel, /\$\{dc\.applications\}/);
});

test("employer review validates the request id and reports backend errors", () => {
  const start = app.indexOf("async function reviewEmployerRequest(id,status)");
  const end = app.indexOf("\nconst DASHBOARD_COPY", start);
  assert.ok(start >= 0 && end > start, "Employer review handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /Number\.isSafeInteger\(requestId\)/);
  assert.match(handler, /\["approved","rejected"\]\.includes\(status\)/);
  assert.match(handler, /supabase\.rpc\("review_employer_request"/);
  assert.match(handler, /catch \(error\)/);
  assert.match(handler, /if \(!user\) return renderAuth\("login"\)/);
});

test("employer account requests are localized and fail closed when duplicate lookup fails", async () => {
  const start = app.indexOf("async function submitEmployerRequest(e)");
  const end = app.indexOf("\nasync function renderEmployerRequestPanel()", start);
  assert.ok(start >= 0 && end > start, "Employer request handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /error: pendingError/);
  assert.match(handler, /if \(pendingError\)/);
  assert.match(handler, /submitButton\.disabled = true/);
  assert.match(handler, /submitButton\.disabled = false/);
  assert.match(handler, /catch \(error\)/);
  assert.match(handler, /copy\.check/);
  const formStart = handler.indexOf("function showEmployerRequestForm()");
  const form = handler.slice(formStart);
  assert.match(form, /ar: \{/);
  assert.match(form, /en: \{/);
  assert.match(form, /fr: \{/);
  assert.match(form, /autocomplete="organization"/);
});


test("employer request panel localizes status and fails closed on lookup errors", () => {
  const start = app.indexOf("async function renderEmployerRequestPanel(){");
  const end = app.indexOf("\nasync function renderAdminPanel()", start);
  assert.ok(start >= 0 && end > start, "Employer request panel must exist");
  const panel = app.slice(start, end);
  assert.match(panel, /if\s*\(error\)/);
  assert.match(panel, /copy\.loadError/);
  assert.match(panel, /ar:\{/);
  assert.match(panel, /en:\{/);
  assert.match(panel, /fr:\{/);
  assert.match(panel, /labels\[r\.status\]/);
  assert.match(panel, /help\[r\.status\]/);
});


test("offline asset fallback resolves versioned URLs from the canonical pre-cache", () => {
  assert.match(sw, /CACHE_NAME\s*=\s*["']workway-smart-v\d+["']/);
  assert.match(sw, /async function matchCachedAsset\(request\)/);
  assert.match(sw, /canonicalUrl\.search = ""/);
  assert.match(sw, /canonicalUrl\.hash = ""/);
  assert.match(sw, /matchCachedAsset\(req\)/);
});


test("remote job search matches French and Arabic country names without treating them as keywords", () => {
  const start = app.indexOf("async function searchJobicyJobs(query)");
  const end = app.indexOf("\nwindow.searchJobicyJobs", start);
  assert.ok(start >= 0 && end > start, "External job search must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /const countryAliases =/);
  assert.match(handler, /"فرنسا":\["france"\]/);
  assert.match(handler, /"المانيا":\["germany","deutschland"\]/);
  assert.match(handler, /const countryTerms =/);
  assert.match(handler, /const keywordWithoutCountry =/);
  assert.match(handler, /const searchPhrase = keywordWithoutCountry\.trim\(\)/);
  assert.match(handler, /const locationWords = normalizedCountryKey\(selectedCity\)/);
  assert.match(handler, /!\["a","au","aux","de","des","du","en","la","le","les","pour","the","in","at","to","and","or"\]\.includes\(term\)/);
  assert.match(handler, /const matchesCountry = job =>/);
  assert.match(handler, /const matchesSearch = job => matchesKeyword\(job\) && matchesCountry\(job\)/);
});

test("global job aggregator keeps deployed country aliases and Arabic fallback in source control", () => {
  assert.match(globalJobs, /const countryAliases: Record<string, string>/);
  assert.match(globalJobs, /"المغرب":"morocco"/);
  assert.match(globalJobs, /const canonical = countryAliases\[raw\]/);
  assert.match(globalJobs, /const candidates = code \? \(countryNamesByCode\[code\] \|\| \[\]\) : \[canonical, raw\]/);
});

test("country normalization removes real Unicode diacritics", () => {
  assert.match(globalJobs, /normalize\("NFD"\)\.replace\(\/\[\\u0300-\\u036f\]\/g, ""\)/);
  assert.match(globalJobs, /allemagne:"germany"/);
  assert.match(globalJobs, /espagne:"spain"/);
});

test("global job aggregator exposes safe per-provider status without leaking API credentials", () => {
  assert.match(globalJobs, /providerStatus: Record<string, \{ ok: boolean; count: number; error\?: string; skipped\?: string \}>/);
  assert.match(globalJobs, /credentials_not_configured/);
  assert.match(globalJobs, /country_not_supported/);
  assert.match(globalJobs, /console\.warn\("Job provider failed:"/);
  assert.doesNotMatch(globalJobs, /ADZUNA_APP_KEY\s*[:=]\s*["'][^"']+["']/);
  assert.match(app, /const providerSummary = Object\.entries\(aggregate\.providers \|\| \{\}\)/);
  assert.match(app, /providerSummary \?/);
  assert.match(app, /workwayCopy\("المصادر:","Sources :","Sources:"\)/);
});


test("runtime diagnostics observe the classic app.js script actually used by the page", () => {
  assert.ok(html.includes('<script src="app.js?v='));
  assert.ok(html.includes("document.querySelector('script[src*=\"app.js\"]')"));
  assert.ok(html.includes('if(appScript) appScript.addEventListener("error"'));
  assert.ok(!html.includes("script[type=\"module\"][src*=\"app.js\"]"));
});


test("storage security migration supports the full CV application flow and private user files", async () => {
  const migration = await readFile(new URL("../supabase/migrations/20261225120000_secure_storage_and_public_company_profiles.sql", import.meta.url), "utf8");
  assert.match(migration, /file_size_limit = 20971520/);
  assert.match(migration, /applications/);
  assert.match(migration, /employers read applicant cvs for own jobs/);
  assert.match(migration, /j\.employer_id = \(SELECT auth\.uid\(\)\)/);
  assert.match(migration, /'user-documents'[\s\S]*?false/);
  assert.match(migration, /'company-assets'[\s\S]*?true/);
  assert.match(migration, /users manage own private documents/);
  assert.match(migration, /employers upload own company assets/);
});

test("public employer profile RPC uses a narrow RLS table and SECURITY INVOKER", async () => {
  const migration = await readFile(new URL("../supabase/migrations/20261225123000_company_public_profile_table.sql", import.meta.url), "utf8");
  assert.match(migration, /CREATE TABLE IF NOT EXISTS public\.company_public_profiles/);
  assert.match(migration, /ENABLE ROW LEVEL SECURITY/);
  assert.match(migration, /public can read approved company profiles/);
  assert.match(migration, /private\.sync_company_public_profile\(\)/);
  assert.match(migration, /REVOKE ALL ON FUNCTION private\.sync_company_public_profile\(\) FROM PUBLIC, anon, authenticated, service_role/);
  assert.match(migration, /SECURITY INVOKER/);
  assert.doesNotMatch(migration, /CREATE OR REPLACE VIEW public\.company_public_profiles/);
});


test("performance migration indexes the two foreign-key lookup paths flagged by Supabase", async () => {
  const migration = await readFile(new URL("../supabase/migrations/20261225130000_index_foreign_key_access_paths.sql", import.meta.url), "utf8");
  assert.match(migration, /company_messages_recipient_id_idx/);
  assert.match(migration, /ON public\.company_messages \(recipient_id\)/);
  assert.match(migration, /notifications_application_id_idx/);
  assert.match(migration, /ON public\.notifications \(application_id\)/);
});


test("private user document manager uses owner-scoped storage, signed links and bounded uploads", () => {
  assert.match(app, /storage\.from\("user-documents"\)\.list\(user\.id/);
  assert.match(app, /createSignedUrl\(path,60\)/);
  assert.match(app, /storage\.from\("user-documents"\)\.remove\(\[path\]\)/);
  assert.match(app, /file\.size > 10 \* 1024 \* 1024/);
  assert.match(app, /path\.startsWith\(user\.id \+ "\/"\)/);
  assert.match(app, /await renderUserDocuments\(\)/);
});


test("Arabic is the first-run language and account fields are localized in all supported languages", () => {
  assert.match(app, /localStorage\.getItem\("workTravelLanguage"\) \|\| "ar"/);
  assert.match(html, /<html lang="ar" dir="rtl">/);
  for (const [id, key] of [["staticAuthName", "auth_name_placeholder"], ["staticAuthEmail", "auth_email_placeholder"], ["staticAuthPassword", "auth_password_placeholder"]]) {
    assert.match(html, new RegExp('id="' + id + '"[^>]*data-i18n-placeholder="' + key + '"'));
    assert.match(app, new RegExp(key + ':'));
  }
  assert.match(manifest, /"lang": "ar"/);
  assert.match(manifest, /"dir": "rtl"/);
});


test("Android touch targets remain tappable and decorative hero artwork cannot intercept taps", () => {
  assert.match(css, /\.hero::after\s*\{[^}]*pointer-events:\s*none/i);
  assert.match(css, /touch-action:\s*manipulation/i);
  assert.match(css, /\.mobile-app-nav[^}]*pointer-events:\s*auto/i);
});

test("assistant routes work to the specialist agent team including release management", async () => {
  const source = await readFile(new URL("../supabase/functions/workway-assistant/index.ts", import.meta.url), "utf8");
  for (const id of ["scout-global", "lingua-ai", "job-analyst", "cv-expert", "apply-agent", "travel-agent", "qa-guardian", "security-agent", "release-manager"]) {
    assert.ok(source.includes('id: "' + id + '"'), "Missing specialist agent " + id);
  }
  assert.match(source, /function route\(question: string\)/);
  assert.match(source, /selected\.map\(a => a\.name/);
  assert.match(source, /لا تدّعِ النشر على متجر/);
});


test("job detail buttons are explicit non-submit controls and use delegated mobile-safe clicks", () => {
  const start = app.indexOf("function displayJobs(list = jobs)");
  const end = app.indexOf("\\nasync function showJob(id)", start);
  assert.ok(start >= 0 && end > start, "Job list renderer must exist");
  const renderer = app.slice(start, end);
  assert.match(renderer, /type="button" data-workway-job-details=/);
  assert.match(renderer, /jobsContainer\\.addEventListener\\("click"/);
  assert.match(renderer, /event\\.preventDefault\\(\\)/);
  assert.match(renderer, /showJob\\(jobId\\)/);
});


test("application form rejects non-positive and fractional job IDs before querying Supabase", () => {
  const start = app.indexOf("async function openApplicationForm(id)");
  const end = app.indexOf("\\nasync function applyJob(e, id)", start);
  assert.ok(start >= 0 && end > start, "Application form handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /Number\\.isSafeInteger\\(normalizedId\\)/);
  assert.match(handler, /normalizedId <= 0/);
  assert.ok(handler.indexOf("normalizedId <= 0") < handler.indexOf('from("jobs")'));
});

test("candidate dashboard loads only the signed-in user's applications and renders their tracking history", () => {
  const start = app.indexOf("async function renderDashboard()");
  const end = app.indexOf("\\nasync function withdrawApplication", start);
  assert.ok(start >= 0 && end > start, "Candidate dashboard must exist");
  const dashboard = app.slice(start, end);
  assert.match(dashboard, /from\\("applications"\\)[\\s\\S]*?eq\\("user_id",user\\.id\\)/);
  assert.match(dashboard, /order\\("created_at",\\{ascending:false\\}\\)/);
  assert.match(dashboard, /applicationStatusLabel\\(a\\.status\\)/);
  assert.match(dashboard, /applicationStatusDescription\\(a\\.status\\)/);
  assert.match(dashboard, /a\\.cover_letter/);
  assert.match(dashboard, /openApplicationCV/);
});

test("candidate can withdraw only their own pending application and refresh the dashboard", () => {
  const start = app.indexOf("async function withdrawApplication(id)");
  const end = app.indexOf("\\nasync function openApplicationCV", start);
  assert.ok(start >= 0 && end > start, "Application withdrawal handler must exist");
  const handler = app.slice(start, end);
  assert.match(handler, /eq\\('id',id\\)\\.eq\\('user_id',user\\.id\\)/);
  assert.match(handler, /app\\.status \\|\\| 'En cours'/);
  assert.match(handler, /from\\('applications'\\)\\.delete\\(\\)\\.eq\\('id',id\\)\\.eq\\('user_id',user\\.id\\)/);
  assert.match(handler, /await renderDashboard\\(\\)/);
});
