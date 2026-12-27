import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("global job cache bounds persisted provider arrays to the UI consumption window", async () => {
  const source = await readFile(new URL("../supabase/functions/global-jobs/index.ts", import.meta.url), "utf8");
  assert.match(source, /function cacheableProviderPayload\(payload: any\): any\s*\{\s*return Array\.isArray\(payload\) \? payload\.slice\(0, 100\) : payload;/);
  assert.match(source, /payload: cacheableProviderPayload\(payload\)/);
});

test("global job cache keeps the original full payload in memory", async () => {
  const source = await readFile(new URL("../supabase/functions/global-jobs/index.ts", import.meta.url), "utf8");
  assert.match(source, /memoryCache\.set\(name, \{ payload, expiresAt: now \+ ttlMs \}\)/);
});

test("global job country filtering preserves direct Arabic country-name matching", async () => {
  const source = await readFile(new URL("../supabase/functions/global-jobs/index.ts", import.meta.url), "utf8");
  assert.match(source, /const locationRaw = clean\(location, 250\)\.toLowerCase\(\)/);
  assert.match(source, /const arabicName = \/\[\\u0600-\\u06ff\]\//);
  assert.match(source, /locationRaw\.includes\(candidate\)/);
});

test("global job search expands Arabic and French agriculture specialties", async () => {
  const source = await readFile(new URL("../supabase/functions/global-jobs/index.ts", import.meta.url), "utf8");
  for (const phrase of ["عامل زراعي", "قطف الفواكه", "تربية المواشي", "سائق جرار"]) {
    assert.ok(source.includes(phrase), "Missing agriculture search phrase: " + phrase);
  }
  assert.match(source, /const searchTerms = \[\.\.\.terms, \.\.\.aliases\]/);
  assert.match(source, /searchTerms\.some\(\(term: string\) => hay\.includes\(term\)\)/);
});
test("frontend preserves Arabic and French agriculture results returned by the global feed", async () => {
  const source = await readFile(new URL("../app.js", import.meta.url), "utf8");
  for (const phrase of ["عامل", "زراعي", "قطف", "الفواكه", "مواشي", "دواجن", "جرار", "بيوت", "الري", "فرز", "ouvrier", "agricole", "cueillette", "recolte"]) {
    assert.ok(source.includes('"'+phrase+'":['), "Missing frontend agriculture alias: " + phrase);
  }
  assert.match(source, /const expandedTerms = queryTerms\.flatMap\(term => termAliases\[term\] \|\| \[term\]\)/);
  assert.match(source, /const matchesKeyword = job => !expandedTerms\.length \|\| expandedTerms\.some/);
});
