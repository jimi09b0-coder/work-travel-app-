import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('application status labels are translated in Arabic, French and English', () => {
  const start = app.indexOf('function applicationStatusLabel(status)');
  const end = app.indexOf('\nfunction applicationAvailabilityLabel', start);
  assert.ok(start >= 0 && end > start, 'Application status formatter must exist');
  const formatter = app.slice(start, end);
  for (const label of [
    'مقبولة', 'مرفوضة', 'قيد المعالجة',
    'Acceptée', 'Refusée', 'En cours',
    'Accepted', 'Rejected', 'In progress'
  ]) assert.ok(formatter.includes(label), 'Missing translated application status: ' + label);
  assert.equal((formatter.match(/workwayCopy\(/g) || []).length, 3,
    'Every application status must use the shared language helper');
});

test('recent search history heading is translated and safely escaped', () => {
  const start = app.indexOf('function renderSearchHistory()');
  const end = app.indexOf('\nfunction useSearchHistory', start);
  assert.ok(start >= 0 && end > start, 'Search history renderer must exist');
  const renderer = app.slice(start, end);
  for (const label of ['عمليات البحث الأخيرة', 'Recherches récentes', 'Recent searches']) {
    assert.ok(renderer.includes(label), 'Missing recent-search heading translation: ' + label);
  }
  assert.match(renderer, /esc\(workwayCopy\(/,
    'The translated heading must be escaped before insertion into HTML');
});
