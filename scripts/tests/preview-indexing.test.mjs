/**
 * Preview deployments must not be indexable; production must be unchanged.
 * Vercel drops its automatic noindex header on custom branch domains, so the
 * app adds X-Robots-Tag itself when VERCEL_ENV is preview/development.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { NOINDEX_HEADER, isNonProductionDeployment } from "@/lib/seo/deploymentEnv";
import nextConfig from "../../next.config.ts";

async function headersFor(vercelEnv) {
  const saved = process.env.VERCEL_ENV;
  if (vercelEnv === undefined) delete process.env.VERCEL_ENV;
  else process.env.VERCEL_ENV = vercelEnv;
  try {
    return await nextConfig.headers();
  } finally {
    if (saved === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = saved;
  }
}

test("only explicit preview/development count as non-production (fail-safe)", () => {
  assert.equal(isNonProductionDeployment({ VERCEL_ENV: "preview" }), true);
  assert.equal(isNonProductionDeployment({ VERCEL_ENV: "development" }), true);
  assert.equal(isNonProductionDeployment({ VERCEL_ENV: "production" }), false);
  assert.equal(isNonProductionDeployment({}), false, "missing VERCEL_ENV must never de-index");
  assert.equal(isNonProductionDeployment({ VERCEL_ENV: "" }), false);
  assert.equal(isNonProductionDeployment({ VERCEL_ENV: "Preview" }), false, "exact match only");
});

test("preview builds send X-Robots-Tag noindex on every path", async () => {
  for (const env of ["preview", "development"]) {
    const rules = await headersFor(env);
    assert.equal(rules.length, 1);
    assert.equal(rules[0].source, "/:path*");
    assert.deepEqual(rules[0].headers, [NOINDEX_HEADER]);
    assert.equal(NOINDEX_HEADER.key, "X-Robots-Tag");
    assert.match(NOINDEX_HEADER.value, /noindex/);
  }
});

test("production and unset VERCEL_ENV send no noindex header", async () => {
  assert.deepEqual(await headersFor("production"), []);
  assert.deepEqual(await headersFor(undefined), []);
});

test("existing config is preserved", () => {
  assert.equal(nextConfig.poweredByHeader, false);
  assert.equal(typeof nextConfig.redirects, "function");
});
