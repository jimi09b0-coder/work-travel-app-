import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const app = read('../app.js');
const html = read('../index.html');
const config = read('../supabase-config.js');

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
