import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("provider job cache is inaccessible to browser roles", async () => {
  const migration = await readFile(
    new URL("../supabase/migrations/20261227004858_reconcile_job_feed_cache_deny_policy.sql", import.meta.url),
    "utf8"
  );
  assert.match(migration, /ALTER TABLE public\.job_feed_cache ENABLE ROW LEVEL SECURITY/);
  assert.match(migration, /REVOKE ALL ON TABLE public\.job_feed_cache FROM anon, authenticated/);
  assert.match(migration, /GRANT ALL ON TABLE public\.job_feed_cache TO service_role/);
  assert.match(migration, /FOR ALL\s+TO anon, authenticated\s+USING \(false\)\s+WITH CHECK \(false\)/s);
});
