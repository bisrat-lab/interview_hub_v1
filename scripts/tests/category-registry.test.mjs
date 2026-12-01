/**
 * Category registry: every language card linked from the UI must resolve to a
 * route (regression: TypeScript was linked from components/InterviewCard.tsx
 * but missing from constants.tech, so /interview/language-specific/typescript
 * returned 404).
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { LANGUAGE_CATEGORIES, findCategory, findCategoryByDbValue } from "../../lib/seo/categories.ts";
import { buildQuestionFilter } from "../../lib/data/questionQuery.ts";
import { LANGUAGE_REGISTRY } from "../../constants/languageCategories.ts";

test("typescript is a registered language category with canonical slug and label", () => {
  const ts = LANGUAGE_CATEGORIES.find((c) => c.slug === "typescript");
  assert.ok(ts, "typescript missing from LANGUAGE_CATEGORIES");
  assert.equal(ts.name, "TypeScript");
  assert.equal(ts.dbCategory, "TypeScript");
});

test("case variants of typescript resolve to the same category", () => {
  for (const param of ["typescript", "TypeScript", "Typescript", "TYPESCRIPT", "%20typescript"]) {
    assert.equal(findCategory("language", param)?.slug, "typescript", param);
  }
});

test("stored lowercase 'typescript' documents match the TypeScript page query", () => {
  assert.equal(findCategoryByDbValue("language", "typescript")?.slug, "typescript");
  const { category } = buildQuestionFilter({ model: "interview", category: "TypeScript" });
  assert.ok(category.$regex.test("typescript"));
  assert.ok(category.$regex.test("TypeScript"));
  assert.ok(!category.$regex.test("javascript"));
});

test("existing language categories still resolve", () => {
  for (const slug of ["html", "css", "javascript", "react", "java", "next", "node", "git", "python"]) {
    assert.equal(findCategory("language", slug)?.slug, slug);
  }
  assert.equal(findCategory("language", "node.js")?.slug, "node");
});

test("language slugs are unique", () => {
  const slugs = LANGUAGE_CATEGORIES.map((c) => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("next page queries the stored 'Next.js' category (regression: it queried 'Next')", () => {
  const next = findCategory("language", "next");
  assert.ok(next);
  assert.equal(next.name, "Next.js");
  assert.equal(next.dbCategory, "Next.js");
  const { category } = buildQuestionFilter({ model: "interview", category: next.dbCategory });
  assert.ok(category.$regex.test("Next.js"));
  assert.ok(category.$regex.test("next.js"));
  assert.ok(category.$regex.test("Next"), "legacy 'Next' still matches");
  assert.ok(!category.$regex.test("NextAuth"));
  assert.ok(!category.$regex.test("Node.js"));
  for (const param of ["next.js", "nextjs", "Next.js"]) {
    assert.equal(findCategory("language", param)?.slug, "next", param);
  }
  assert.equal(findCategoryByDbValue("language", "Next.js")?.slug, "next");
});

test("every registry entry is routable and its stored values map back to it", () => {
  for (const entry of LANGUAGE_REGISTRY) {
    const cat = findCategory("language", entry.slug);
    assert.equal(cat?.slug, entry.slug);
    assert.match(entry.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, `slug ${entry.slug} must be lowercase-hyphenated`);
    for (const value of [entry.dbCategory, ...(entry.legacyDbValues ?? [])]) {
      assert.equal(findCategoryByDbValue("language", value)?.slug, entry.slug, value);
      const { category } = buildQuestionFilter({ model: "interview", category: entry.dbCategory });
      assert.ok(category.$regex.test(value), `${entry.slug} query must match ${value}`);
    }
  }
});

test("node page still includes legacy 'Node.js' documents", () => {
  const { category } = buildQuestionFilter({ model: "interview", category: "Node" });
  assert.ok(category.$regex.test("Node.js"));
  assert.ok(category.$regex.test("Node"));
});
