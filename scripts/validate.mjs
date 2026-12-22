import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const required = ['index.html','app.js','style.css','supabase-config.js','py3_server.py'];
for (const file of required) {
  if (!fs.existsSync(path.join(root,file))) throw new Error(`Missing required file: ${file}`);
}

const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const js = fs.readFileSync(path.join(root,'app.js'),'utf8');
const css = fs.readFileSync(path.join(root,'style.css'),'utf8');
const config = fs.readFileSync(path.join(root,'supabase-config.js'),'utf8');

if (/service[_-]?role|SUPABASE_SERVICE_ROLE|SECRET_KEY/i.test(config)) throw new Error('Service-role or secret Supabase credential found in browser configuration.');
if (!/createClient\s*\(/.test(config)) throw new Error('Supabase client configuration is missing createClient().');
if (/^try\s*\{[\s\S]{0,500}await import\(/m.test(js.slice(0, 18000))) throw new Error('The main app module must not block initial rendering on a top-level awaited CDN import.');
if (/supabase\.auth\.admin\s*\./.test(js)) throw new Error('Client bundle must not use Supabase admin auth APIs.');
if (/\b(?:eval|Function)\s*\(/.test(js)) throw new Error('Dynamic code execution is not allowed in app.js.');
if (/\.update\s*\(\s*\{[^}]*\b(?:role|is_admin)\s*:/s.test(js)) throw new Error('Client code must not update role or is_admin directly.');

if (!css.includes('@media(prefers-reduced-motion:reduce)')) throw new Error('Missing reduced-motion accessibility rule.');
if (!html.includes('name="viewport"')) throw new Error('Missing responsive viewport meta tag.');
if (!html.includes('WorkWay Smart | Emploi international & voyage')) throw new Error('WorkWay product title is missing.');
if (!html.includes('id="smartSearchForm"') || !html.includes('id="smartSearchInput"')) throw new Error('Smart search interface is missing.');
if (!js.includes('function runSmartSearch(input)') || !js.includes('bindSmartSearch();')) throw new Error('Smart search behavior is missing.');
if (!/async function openApplicationForm\s*\(/.test(js)) throw new Error('The application form loader uses await and must be declared async.');
const companySaveIndex = js.indexOf('async function saveCompanyProfile(e)');
const employerDashboardIndex = js.indexOf('async function renderEmployerDashboard()');
if (companySaveIndex < 0 || employerDashboardIndex < 0 || companySaveIndex > employerDashboardIndex || !js.includes('window.saveCompanyProfile=saveCompanyProfile')) {
  throw new Error('Company profile save handler must be defined at module scope before the employer dashboard and exported for its form.');
}
if (!js.includes('ar: {') || !js.includes('en: {') || !js.includes('fr: {')) throw new Error('Arabic, English and French language dictionaries are required.');
if (!js.includes('const WORKWAY_UI_PHRASES') || !js.includes('translateUnkeyedText(lang)') || !js.includes('window.__workwayLanguageObserver')) throw new Error('Whole-app and dynamically rendered language translation is missing.');
if (!html.includes('id="py3ConnectionStatus"') || !js.includes('async function checkLocalPythonBridge') || !fs.readFileSync(path.join(root,'py3_server.py'),'utf8').includes('/api/health')) throw new Error('Pydroid 3 / Python 3 local bridge is not connected.');

if (!css.includes('.smart-assistant{')) throw new Error('Smart search interface styles are missing.');

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(m => m[1]);
const duplicates = [...new Set(ids.filter((id,i) => ids.indexOf(id) !== i))];
if (duplicates.length) throw new Error(`Duplicate HTML id(s): ${duplicates.join(', ')}`);

for (const match of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"'#]+)["'][^>]*>/gi)) {
  const ref = match[1].split('?')[0];
  if (/^(?:https?:|data:|#)/i.test(ref)) continue;
  if (!fs.existsSync(path.join(root,ref))) throw new Error(`Missing local asset: ${ref}`);
}

const inlineHandlers = [...html.matchAll(/\bon(?:click|change|input|keydown|submit)=["']([^"']+)["']/gi)]
  .flatMap(m => [...m[1].matchAll(/\b([A-Za-z_$][\w$]*)\s*\(/g)].map(x => x[1]));
const knownGlobals = new Set([...js.matchAll(/\bwindow\.([A-Za-z_$][\w$]*)\s*=/g)].map(m => m[1]));
for (const match of html.matchAll(/\bwindow\.([A-Za-z_$][\w$]*)\s*=/g)) knownGlobals.add(match[1]);
const functionNames = new Set([...js.matchAll(/(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g)].map(m => m[1]));
const inlineFunctionNames = new Set([...html.matchAll(/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g)].map(m => m[1]));
const ignored = new Set(['if','searchJobs','resetView','openAccount','toggleFavoritesOnly','clearFavorites','updateTravelGuide']);
const missingHandlers = [...new Set(inlineHandlers.filter(name => !ignored.has(name) && !knownGlobals.has(name) && !functionNames.has(name) && !inlineFunctionNames.has(name)))];
if (missingHandlers.length) throw new Error(`Unknown inline handler(s): ${missingHandlers.join(', ')}`);

const signupButton = html.match(/<button[^>]*id=["']directSignupButton["'][^>]*>/i)?.[0] || '';
if (!signupButton || /\bonclick=/i.test(signupButton)) throw new Error('Signup must use the form submit handler, not a duplicate inline click handler.');
if (!js.includes('async function directSignup()') || !js.includes('await directSignup();')) throw new Error('Signup handler is missing or not connected to the form.');
if (!js.includes('showResendConfirmation(email)')) throw new Error('Signup confirmation resend action is missing.');
if (!js.includes('function handleAuthRedirectError()') || !js.includes('new URLSearchParams(window.location.search)')) throw new Error('Supabase auth redirect errors must be handled in both query and fragment parameters.');
if (/\\\s/.test(js)) throw new Error('Email validation regexes must use the JavaScript whitespace escape \s, not a literal backslash and s.');
if (js.includes(String.raw`\\.`)) throw new Error('Email validation regexes must escape a dot as \\. in JavaScript regex literals.');
if (!js.includes('async function resendConfirmation(email)') || !js.includes('finally {') || !js.includes('supabase.auth.resetPasswordForEmail(email, {redirectTo})')) throw new Error('Auth resend/reset flows must handle pending states and errors.');
if (/decodeURIComponent\(description/.test(js)) throw new Error('Auth redirect descriptions must not be decoded twice.');
if (!/app\.js\?v=\d{8}-\d+/.test(html)) throw new Error('app.js must use a versioned URL to prevent stale browser cache.');
if (!js.includes('function openExternalJobSearch(country)') || !js.includes('indeed') || !js.includes('linkedin.com/jobs/search')) throw new Error('External job search providers or country search handler are missing.');


for (const match of js.matchAll(/target=["']_blank["'][^>]*>/gi)) {
  if (!/\brel=["'][^"']*noopener(?:\s+|\b)[^"']*["']/i.test(match[0])) {
    throw new Error('Generated target=_blank link in app.js is missing rel=noopener.');
  }
}

for (const match of js.matchAll(/href=["']\$\{[^}]+\}["']/g)) {
  if (!/safeExternalUrl/.test(js.slice(Math.max(0, match.index - 500), match.index + 500))) {
    throw new Error('Generated external href should pass through safeExternalUrl().');
  }
}
for (const match of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
  if (!/\brel=["'][^"']*noopener(?:\s+|\b)[^"']*["']/i.test(match[0])) {
    throw new Error('External target=_blank link is missing rel=noopener.');
  }
}

if (!js.includes('supabase.functions.invoke("global-jobs"') || !js.includes('limit: 250')) throw new Error('Global multi-provider job search integration is missing.');
if (!js.includes('Les sources connectées ne contiennent pas de résultat') || !js.includes('openExternalJobSearch(\'Indeed\')')) throw new Error('External search empty-state fallback is missing.');


const criticalBehaviors = [
  'async function searchJobs(',
  'async function searchJobicyJobs(',
  'function displayJobs(',
  'async function applyJob(',
  'function toggleFavorite(',
  'function setLanguage(',
  'function runSmartSearch(',
  'function bindSmartSearch(',
  'async function directSignup(',
  'function saveCandidateProfile(',
  'function openExternalJobSearch(',
];
for (const behavior of criticalBehaviors) {
  if (!js.includes(behavior)) throw new Error(`Critical behavior missing: ${behavior}`);
}
for (const exposed of ['window.searchJobs=searchJobs','window.applyJob=applyJob','window.runSmartSearch=runSmartSearch','window.toggleFavorite=toggleFavorite','window.setLanguage = setLanguage','window.directSignup = directSignup']) {
  if (!js.includes(exposed)) throw new Error(`Critical interaction is not exposed: ${exposed}`);
}

console.log(`Validation passed: ${required.length} required files, ${ids.length} unique HTML ids, ${inlineHandlers.length} inline handler references.`);