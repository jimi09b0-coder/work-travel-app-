import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const app = read('../app.js');
const html = read('../index.html');
const config = read('../supabase-config.js');
const css = read('../style.css');

test('frontend consistency validator passes', () => {
  const output = execFileSync(process.execPath, ['scripts/validate.mjs'], { encoding: 'utf8' });
  assert.match(output, /Validation passed:/);
});

test('main application module parses as an ES module', () => {
  const output = execFileSync(process.execPath, ['--input-type=module', '--check'], {
    input: app,
    encoding: 'utf8'
  });
  assert.equal(output, '');
});

test('browser fallback and main Supabase client use the same project endpoint', () => {
  const configured = config.match(/createClient\(\s*["'](https:\/\/[^"']+)["']/);
  const fallbacks = [...html.matchAll(/createClient\(\s*["'](https:\/\/[^"']+\.supabase\.co)["']/g)]
    .map((match) => match[1]);
  assert.ok(configured, 'Supabase endpoint must be configured in supabase-config.js');
  assert.ok(fallbacks.length >= 1, 'static auth fallback must have a Supabase endpoint');
  for (const endpoint of fallbacks) assert.equal(endpoint, configured[1]);
});

test('browser configuration contains no service-role or secret credential', () => {
  assert.doesNotMatch(config, /service[_-]?role|SUPABASE_SERVICE_ROLE|SECRET_KEY/i);
  assert.match(config, /sb_publishable_/);
});

test('critical candidate and employer workflows remain present', () => {
  for (const marker of [
    'async function searchJobs(',
    'async function applyJob(',
    'async function saveCandidateProfile(',
    'async function saveCompanyProfile(',
    'async function renderEmployerDashboard(',
    'function setLanguage(',
    'window.workwayAskAssistant'
  ]) assert.ok(app.includes(marker), `Missing workflow marker: ${marker}`);
});


test('account deletion is authenticated, explicitly confirmed, and server-side only', () => {
  const deletion = read('../supabase/functions/workway-delete-account/index.ts');
  assert.match(app, /async function requestAccountDeletion\(\)/);
  assert.match(app, /functions\.invoke\("workway-delete-account"/);
  assert.match(app, /confirmation: "DELETE_MY_ACCOUNT"/);
  assert.match(deletion, /auth\.getUser\(token\)/);
  assert.match(deletion, /body\.confirmation !== "DELETE_MY_ACCOUNT"/);
  assert.match(deletion, /auth\.admin\.deleteUser\(userId\)/);
  assert.match(deletion, /removePrefixFiles\(admin, "cvs", userId\)/);
  assert.match(deletion, /removePrefixFiles\(admin, "cvs", "applications\/" \+ userId\)/);
  assert.match(deletion, /removePrefixFiles\(admin, "user-documents", userId\)/);
  assert.match(deletion, /removePrefixFiles\(admin, "company-assets", userId\)/);
  assert.match(deletion, /update\(\{ is_active: false \}\)/);
  assert.doesNotMatch(app, /SUPABASE_SERVICE_ROLE_KEY|SUPABASE_SECRET_KEYS|sb_secret_/i);
});

test('privacy policy explains in-app account deletion and support fallback', () => {
  const privacy = read('../privacy.html');
  assert.match(privacy, /Delete account/);
  assert.match(privacy, /protected server function/);
  assert.match(privacy, /Jimi09b0@gmail\.com/);
});


test('global job detail and apply controls remain visible and responsive', () => {
  assert.match(app, /data-external-detail-toggle/);
  assert.match(app, /externalJobDetails-/);
  assert.match(app, /Complete the application on the source website, not inside WorkWay/);
  assert.ok(css.includes(".external-job-actions{"));
  assert.ok(css.includes(".external-job-details[hidden]{display:none}"));
  assert.ok(css.includes(".external-job-actions>a.primary-button"));
  assert.ok(css.includes(".external-job-actions{flex-direction:column}"));
});

test('privacy and terms pages are packaged for offline and Android use', async () => {
  const sw = read('../sw.js');
  assert.match(sw, /workway-smart-v[0-9]+/);
  assert.match(sw, /"\.\/privacy\.html"/);
  assert.match(sw, /"\.\/terms\.html"/);
  for (const path of ['../.github/workflows/build-android-apk.yml', '../.github/workflows/build-android-aab.yml', '../.github/workflows/build-android-signed.yml']) {
    const workflow = read(path);
    assert.match(workflow, /cp index\.html privacy\.html terms\.html/);
  }
});


test('public global job aggregator accepts anonymous visitors without weakening private functions', () => {
  const supabaseConfig = read('../supabase/config.toml');
  assert.match(supabaseConfig, /\[functions\.global-jobs\]/);
  assert.match(supabaseConfig, /verify_jwt\s*=\s*false/);
  const globalJobs = read('../supabase/functions/global-jobs/index.ts');
  assert.match(globalJobs, /Deno\.serve\(async \(req: Request\)/);
  assert.doesNotMatch(supabaseConfig, /\[functions\.workway-assistant\][\s\S]*?verify_jwt\s*=\s*false/);
  assert.doesNotMatch(supabaseConfig, /\[functions\.workway-delete-account\][\s\S]*?verify_jwt\s*=\s*false/);
});


test('mobile-first visual refinement keeps RTL job cards and responsive layouts stable', () => {
  const css = read('../style.css');
  assert.match(css, /\.work-sector-hub\s*\{[^}]*width:100%/s);
  assert.match(css, /html\[dir="rtl"\] \.job-card-title/);
  assert.match(css, /html\[dir="rtl"\] \.favorite-button/);
  assert.match(css, /@media\(max-width:760px\)/);
  assert.match(css, /\.dashboard-stats/);
  assert.match(css, /\.job-details-panel/);
});

test('job detail interface localizes its key sections and actions in Arabic, French and English', () => {
  const start = app.indexOf('async function showJob(id) {');
  const end = app.indexOf('\nasync function showCompanyProfile', start);
  assert.ok(start >= 0 && end > start, 'Job details handler must exist');
  const details = app.slice(start, end);
  for (const arabicLabel of [
    'عرض عمل', 'الوظيفة مغلقة', 'وظيفة نشطة', 'الشركة',
    'الوصف', 'الشروط والمتطلبات', 'الاستعداد للسفر',
    'الوثائق', 'السكن', 'النقل', 'التأمين',
    'طلب التوظيف', 'قدّم الآن', 'إغلاق التفاصيل', 'وظائف مشابهة'
  ]) assert.ok(details.includes(arabicLabel), 'Missing Arabic job detail label: ' + arabicLabel);
  assert.ok(details.split('workwayCopy(').length - 1 >= 15, 'Job details must use the shared three-language translation helper');
});



test('explicit job searches always query global providers even when local results exist', () => {
  const start = app.indexOf('async function searchJobs(saveHistory = false)');
  const end = app.indexOf('\nasync function fetchJsonWithTimeout', start);
  assert.ok(start >= 0 && end > start, 'Main search handler must exist');
  const handler = app.slice(start, end);
  assert.match(handler, /displayJobs\(list\)/);
  assert.match(handler, /if \(saveHistory && raw\) await searchJobicyJobs\(raw\)/);
  assert.doesNotMatch(handler, /list\.length === 0/);
});


test('application tracking status descriptions and dates follow the selected language', () => {
  const start = app.indexOf('function applicationStatusDescription(status)');
  const end = app.indexOf('function applicationAvailabilityLabel', start);
  assert.ok(start >= 0 && end > start, 'Application status description helper must exist');
  const helper = app.slice(start, end);
  for (const phrase of ['وافق صاحب العمل على طلبك.', 'رفض صاحب العمل طلبك.', 'طلبك قيد المعالجة لدى صاحب العمل.', 'The employer accepted your application.', 'The employer declined your application.']) {
    assert.ok(helper.includes(phrase), 'Missing localized tracking feedback: ' + phrase);
  }
  const dashboardStart = app.indexOf('async function renderDashboard()');
  const dashboardEnd = app.indexOf('async function ', dashboardStart + 30);
  const dashboard = app.slice(dashboardStart, dashboardEnd);
  assert.match(dashboard, /applicationStatusDescription\(a\.status\)/);
  assert.match(dashboard, /toLocaleDateString\(dashboardLang === "ar" \? "ar-DZ" : dashboardLang === "en" \? "en-GB" : "fr-FR"\)/);
});

test('existing application status is localized in Arabic French and English', () => {
  const start = app.indexOf("async function showJob(id) {");
  const end = app.indexOf("\nasync function showCompanyProfile", start);
  assert.ok(start >= 0 && end > start, 'Job details handler must exist');
  const handler = app.slice(start, end);
  assert.match(handler, /alreadyApplied/);
  assert.match(handler, /workwayCopy\("سبق أن تقدمت لهذه الوظيفة","Vous avez déjà postulé à cette offre","You have already applied for this job"\)/);
});

test('candidate application feedback is localized in Arabic French and English', () => {
  const start = app.indexOf('async function applyJob(e, id)');
  const end = app.indexOf('\nfunction openAccount', start);
  assert.ok(start >= 0 && end > start, 'Candidate application handler must exist');
  const handler = app.slice(start, end);
  for (const phrase of [
    'معرّف الوظيفة غير صالح', 'هذا الإعلان لم يعد متاحاً',
    'أكمل رسالة التحفيز وحدد موعد توفرك', 'أضف سيرتك الذاتية',
    'تعذر حفظ طلب التوظيف', 'تم إرسال طلب التوظيف بنجاح'
  ]) assert.ok(handler.includes(phrase), 'Missing Arabic application feedback: ' + phrase);
  assert.ok(handler.split('workwayCopy(').length - 1 >= 10, 'Application feedback should use shared language helper');
});

test('global job search loading and failure feedback supports Arabic French and English', () => {
  const start = app.indexOf('async function searchJobicyJobs(query)');
  const end = app.indexOf('\nwindow.searchJobicyJobs', start);
  assert.ok(start >= 0 && end > start, 'Global job search handler must exist');
  const handler = app.slice(start, end);
  for (const phrase of ['جارٍ البحث عن الوظائف', 'البحث الخارجي غير متاح مؤقتاً', 'تعذر الاتصال بمصادر الوظائف']) {
    assert.ok(handler.includes(phrase), 'Missing Arabic global search feedback: ' + phrase);
  }
  assert.ok(handler.includes('workwayCopy('), 'Global search feedback must use shared language helper');
});


test('authentication screens and signup/sign-in validation are localized in Arabic', () => {
  const authStart = app.indexOf('function renderAuth(mode="register", message="")');
  const authEnd = app.indexOf('\nfunction authMessage', authStart);
  assert.ok(authStart >= 0 && authEnd > authStart, 'Authentication form renderer must exist');
  const auth = app.slice(authStart, authEnd);
  for (const phrase of ['مساحة المرشح', 'تسجيل الدخول', 'إنشاء حساب', 'الاسم الكامل', 'البريد الإلكتروني', 'كلمة المرور']) {
    assert.ok(auth.includes(phrase), 'Missing Arabic authentication label: ' + phrase);
  }
  const registerStart = app.indexOf('async function register(e)');
  const loginEnd = app.indexOf('\nfunction getProfileCompletion', registerStart);
  assert.ok(registerStart >= 0 && loginEnd > registerStart, 'Signup and sign-in handlers must exist');
  const handlers = app.slice(registerStart, loginEnd);
  for (const phrase of ['أدخل اسمك الكامل', 'أدخل بريدك الإلكتروني', 'أدخل كلمة المرور', 'جارٍ تسجيل الدخول']) {
    assert.ok(handlers.includes(phrase), 'Missing Arabic authentication feedback: ' + phrase);
  }
  assert.ok(handlers.split('workwayCopy(').length - 1 >= 8, 'Authentication feedback should use shared language helper');
});


test('dashboard, travel checklist and profile helper provide Arabic feedback', () => {
  const dashboardStart = app.indexOf('async function renderDashboard()');
  const dashboardEnd = app.indexOf('\nfunction ', dashboardStart + 20);
  assert.ok(dashboardStart >= 0 && dashboardEnd > dashboardStart, 'Candidate dashboard renderer must exist');
  const dashboard = app.slice(dashboardStart, dashboardEnd);
  assert.ok(dashboard.includes('وضع علامة مقروء على الكل'), 'Dashboard notification action must be Arabic');

  const travelStart = app.indexOf('function updateTravelGuide()');
  const travelEnd = app.indexOf('\nfunction resetView()', travelStart);
  assert.ok(travelStart >= 0 && travelEnd > travelStart, 'Travel checklist handlers must exist');
  const travel = app.slice(travelStart, travelEnd);
  assert.ok(travel.includes('هل تريد إعادة ضبط قائمة التجهيز؟'), 'Checklist reset confirmation must be Arabic');

  const profileStart = app.indexOf('function optimizeCandidateProfile()');
  const profileEnd = app.indexOf('\nasync function updateProfileName', profileStart);
  assert.ok(profileStart >= 0 && profileEnd > profileStart, 'Profile helper must exist');
  const profile = app.slice(profileStart, profileEnd);
  for (const phrase of ['مهني جاد', '10 سنوات من الخبرة', 'تم تحسين الملف']) {
    assert.ok(profile.includes(phrase), 'Missing Arabic profile helper text: ' + phrase);
  }
  assert.ok(profile.split('workwayCopy(').length - 1 >= 8, 'Profile helper should use shared language helper');
});


test('global job search no-results and service errors are localized in Arabic', () => {
  const start = app.indexOf('async function searchJobicyJobs(query)');
  const end = app.indexOf('\nwindow.searchJobicyJobs', start);
  assert.ok(start >= 0 && end > start, 'Global job search handler must exist');
  const search = app.slice(start, end);
  for (const phrase of ['لم نعثر على وظائف مطابقة', 'لم نعثر على وظيفة مطابقة', 'خدمة البحث العالمي غير متاحة']) {
    assert.ok(search.includes(phrase), 'Missing Arabic search fallback: ' + phrase);
  }
});


test('shared starter storage quota is authenticated and checked before uploads', () => {
  assert.match(app, /WORKWAY_STORAGE_QUOTA_BYTES\s*=\s*700\s*\*\s*1024\s*\*\s*1024/);
  assert.ok(app.includes('Le quota de stockage partagé WorkWay Smart (700 Mo) est atteint.'));
  assert.ok(!app.includes('Le quota de démarrage WorkWay Smart (300 Mo) est atteint.'));
  assert.match(app, /functions\.invoke\("workway-storage-usage"/);
  assert.match(app, /checkStorageCapacity\(file/);
  assert.match(app, /id="workwayStorageQuota"/);
  const storageFn = read('../supabase/functions/workway-storage-usage/index.ts');
  assert.match(storageFn, /admin\.auth\.getUser\(token\)/);
  assert.match(storageFn, /SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(storageFn, /quota_bytes: 734003200/);
  assert.match(storageFn, /entryPath === excludeCvPath/);
  assert.match(storageFn, /company-assets/);
  const migration = read('../supabase/migrations/20261226011000_drop_public_storage_usage_rpc.sql');
  assert.match(migration, /DROP FUNCTION IF EXISTS public\.workway_storage_usage/);
});


test('shared 700 MiB storage quota is enforced atomically by the database', () => {
  const migration = read('../supabase/migrations/20261229010000_enforce_workway_storage_quota_700mib.sql');
  assert.match(migration, /CREATE OR REPLACE FUNCTION public\.enforce_workway_storage_quota/);
  assert.match(migration, /pg_advisory_xact_lock/);
  assert.match(migration, /734003200/);
  assert.match(migration, /BEFORE INSERT OR UPDATE OF bucket_id, metadata ON storage\.objects/);
  assert.match(migration, /WORKWAY_STORAGE_QUOTA_EXCEEDED/);
  assert.match(migration, /REVOKE ALL ON FUNCTION public\.enforce_workway_storage_quota/);
});


test('slow backend requests cannot block public jobs or duplicate the global feed at startup', () => {
  assert.match(app, /function withUiTimeout\(promise, milliseconds, message\)/);
  assert.match(app, /supabase\.auth\.getUser\(\), 7000/);
  const loadStart = app.indexOf('async function loadJobs()');
  const loadEnd = app.indexOf('window.forgotPassword', loadStart);
  assert.ok(loadStart >= 0 && loadEnd > loadStart, 'Job loader must exist');
  const loader = app.slice(loadStart, loadEnd);
  assert.match(loader, /withUiTimeout\([\s\S]*?9000/);
  assert.equal((loader.match(/await searchJobicyJobs\(""\)/g) || []).length, 2,
    'The loader should call the public feed once per branch: database success or fallback');
  assert.match(loader, /void renderEmployerRequestPanel\(\)\.catch/);
  const initStart = app.indexOf('async function initializeApp()');
  const initEnd = app.indexOf('if (document.readyState', initStart);
  const init = app.slice(initStart, initEnd);
  assert.doesNotMatch(init, /if \(!Array\.isArray\(jobs\)[\s\S]*?searchJobicyJobs/);
});
