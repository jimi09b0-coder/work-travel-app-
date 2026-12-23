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
