import fs from "node:fs";

const typesPath = new URL("../types/database.types.ts", import.meta.url);
const configPath = new URL("../supabase-config.js", import.meta.url);
const types = fs.readFileSync(typesPath, "utf8");
const config = fs.readFileSync(configPath, "utf8");

const requiredTables = [
  "applications",
  "company_messages",
  "company_public_profiles",
  "employer_requests",
  "job_feed_cache",
  "jobs",
  "notifications",
  "profiles",
];
const requiredFunctions = [
  "get_company_public_profile",
  "review_employer_request",
  "update_company_profile",
  "update_own_cv_path",
];

function requireBlock(name, blockName) {
  const start = types.indexOf(blockName + ": {");
  if (start < 0) throw new Error("Generated Supabase types are missing " + blockName);
  const end = types.indexOf("\n    },", start);
  const block = types.slice(start, end < 0 ? types.length : end);
  for (const item of name) {
    if (!new RegExp("\\b" + item + ": \\{").test(block)) {
      throw new Error("Generated Supabase types are missing " + blockName + "." + item);
    }
  }
}

requireBlock(requiredTables, "Tables");
requireBlock(requiredFunctions, "Functions");

const projectUrl = "https://qtbidcnjbcqjfzcrykxm.supabase.co";
if (!config.includes(projectUrl)) {
  throw new Error("Browser Supabase client is not configured for the active WorkWay Smart project.");
}
if (/service[_-]?role|SUPABASE_SERVICE_ROLE|SECRET_KEY|sb_secret_/i.test(config)) {
  throw new Error("A privileged Supabase secret must never appear in browser configuration.");
}
if (!types.includes('PostgrestVersion: "14.18"')) {
  throw new Error("Generated database types are missing the PostgREST version metadata.");
}

console.log("Supabase type integrity passed: 8 tables, 4 RPC functions, active project URL, and browser-key safety.");
