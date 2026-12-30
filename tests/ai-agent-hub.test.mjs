import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const assistant = await readFile(new URL("../supabase/functions/workway-assistant/index.ts", import.meta.url), "utf8");

test("specialist selector is wired through the authenticated assistant bridge", () => {
  assert.match(html, /id="wwHelpAgent"/);
  assert.match(html, /health_heritage/);
  assert.match(html, /askAssistant\(input\.value,agentSelect\?\.value/);
  assert.match(app, /workwayAskAssistant = async function\\(question, language\\)/);
  assert.match(app, /const agent = arguments\[2\]/);\n  assert.match(app, /agent: \["career","cv","mobility","business","safety","health_heritage"\]/);
});

test("server only accepts known specialist roles and applies safe health boundaries", () => {
  assert.match(assistant, /agentProfiles: Record<string, string>/);
  assert.match(assistant, /health_heritage:/);
  assert.match(assistant, /لا تشخّص ولا تصف علاجاً بديلاً، ولا تضمن الشفاء/);
  assert.match(assistant, /لا تطلب كلمات المرور أو رموز التحقق أو بيانات الدفع/);
});

test("specialist choices are translated in the active interface language", () => {
  assert.match(html, /Assistant général/);
  assert.match(html, /وكيل السلامة الرقمية/);
  assert.match(html, /Medical and prophetic heritage knowledge/);
});
