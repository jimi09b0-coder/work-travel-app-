import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('candidate profile validation and save feedback is localized in all supported languages', () => {
  const start = app.indexOf('async function saveCandidateProfile(e)');
  const end = app.indexOf('\nfunction optimizeCandidateProfile', start);
  assert.ok(start >= 0 && end > start, 'Candidate profile save handler must exist');
  const handler = app.slice(start, end);
  for (const phrase of [
    'أدخل اسمك الكامل', 'تعذر حفظ الملف الشخصي',
    'لم يُحفظ الملف', 'تم حفظ الملف المهني بنجاح',
    'Veuillez saisir votre nom', 'Impossible d’enregistrer le profil',
    'Please enter your full name', 'Could not save the profile',
    'Professional profile saved successfully'
  ]) assert.ok(handler.includes(phrase), 'Missing localized profile feedback: ' + phrase);
  assert.ok((handler.match(/workwayCopy\(/g) || []).length >= 5,
    'Profile validation, errors and success must use the shared language helper');
});
