// The Worker must run first only for the paths it handles. Running it for
// every request counts each static asset against the Workers invocation cap.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url).pathname;
const raw = readFileSync(root + "wrangler.worker.jsonc", "utf8");
const cfg = JSON.parse(raw.replace(/^\s*\/\/.*$/gm, ""));

test("run_worker_first is a pattern list, not true", () => {
  assert.ok(Array.isArray(cfg.assets.run_worker_first));
});

test("worker-handled paths are covered", () => {
  const p = cfg.assets.run_worker_first;
  for (const need of ["/blog/*", "/posts", "/posts/*", "/api/search"]) {
    assert.ok(p.includes(need), `missing ${need}`);
  }
});

test("static pages and assets are not forced through the worker", () => {
  const p = cfg.assets.run_worker_first;
  assert.ok(!p.includes("/*"));
  assert.ok(!p.includes("/assets/*"));
});
