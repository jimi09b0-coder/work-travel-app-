import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const assistant = await readFile(new URL("../supabase/functions/workway-assistant/index.ts", import.meta.url), "utf8");

test("AI assistant sends useful work context without contact details or CV contents", () => {
  const start = app.indexOf("function buildWorkWayAssistantContext()");
  const end = app.indexOf("// Secure AI assistant bridge", start);
  assert.ok(start >= 0 && end > start);
  const builder = app.slice(start, end);
  for (const field of ["profileHeadline", "profileSkills", "profileExperience", "profileEducation", "countryFilter", "externalSearchLocation", "typeFilter"]) {
    assert.ok(builder.includes(field), "Missing context field " + field);
  }
  assert.doesNotMatch(builder, /profilePhone|profileEmail|cv_path|password|user\.id/);
  assert.match(app, /context: buildWorkWayAssistantContext\(\)/);
  assert.match(assistant, /const context = String\(body\.context \|\| ""\)\.trim\(\)\.slice\(0, 1200\)/);
});

test("AI assistant upstream calls have a hard timeout and disable response storage", () => {
  assert.match(assistant, /signal: AbortSignal\.timeout\(20000\)/);
  assert.match(assistant, /store: false/);
  assert.match(assistant, /timedOut \? 504 : 502/);
});

test("AI assistant rejects valid JSON with an invalid top-level shape", () => {
  assert.match(assistant, /const parsed: unknown = await req\.json\(\)/);
  assert.match(assistant, /!parsed \|\| typeof parsed !== "object" \|\| Array\.isArray\(parsed\)/);
  assert.match(assistant, /يجب إرسال بيانات الطلب بصيغة كائن JSON/);
});
