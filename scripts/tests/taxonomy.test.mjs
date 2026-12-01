/**
 * Unit tests for category/type normalization: client-side filter options and
 * matching (lib/interview/taxonomy.ts) and the server-side Mongo filters and
 * difficulty/type hub breakdown (lib/data/questionQuery.ts).
 *
 * Value sets mirror what the production audit found (2026-11-12), e.g.
 * "Technical"/"technical", "Conceptual"/"conceptual", "react", "git",
 * "Node" + "Node.js".
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  taxonomyKey,
  buildTaxonomyOptions,
  matchesQuestionFilters,
} from "../../lib/interview/taxonomy.ts";
import {
  escapeRegExp,
  storedCategoryValues,
  caseInsensitiveExact,
  buildQuestionFilter,
  mergeCategoryBreakdown,
} from "../../lib/data/questionQuery.ts";

// --- taxonomyKey -------------------------------------------------------------

test("taxonomyKey folds case and whitespace only", () => {
  assert.equal(taxonomyKey("Technical"), "technical");
  assert.equal(taxonomyKey("  technical "), "technical");
  assert.equal(taxonomyKey("System   Design"), "system design");
  assert.equal(taxonomyKey(undefined), "");
  assert.equal(taxonomyKey(null), "");
  assert.equal(taxonomyKey(42), "");
  // Distinct words are never merged.
  assert.notEqual(taxonomyKey("problem-solving"), taxonomyKey("problem solving"));
  assert.notEqual(taxonomyKey("coding"), taxonomyKey("technical"));
});

// --- Filter options ------------------------------------------------------------

const AUDIT_TYPES = [
  "API Design and Development", "Conceptual", "Deployment", "Performance Optimization",
  "Security and Authentication", "Technical", "advanced-commands", "behavioral",
  "branching-and-merging", "coding", "collaboration", "conceptual", "debugging",
  "system design", "technical", "workflow",
];

test("case variants produce one option each, unrelated types stay separate", () => {
  const options = buildTaxonomyOptions(AUDIT_TYPES);
  const values = options.map((o) => o.value);
  assert.equal(new Set(values).size, values.length, "no duplicate option values");
  assert.equal(options.length, AUDIT_TYPES.length - 2, "only Technical/technical and Conceptual/conceptual merge");
  assert.deepEqual(options.find((o) => o.value === "technical"), { value: "technical", label: "Technical" });
  assert.deepEqual(options.find((o) => o.value === "conceptual"), { value: "conceptual", label: "Conceptual" });
  assert.ok(values.includes("coding") && values.includes("debugging") && values.includes("behavioral"));
});

test("labels keep stored casing and capitalize the first letter as before", () => {
  const options = buildTaxonomyOptions(AUDIT_TYPES);
  const label = (v) => options.find((o) => o.value === v)?.label;
  assert.equal(label("api design and development"), "API Design and Development");
  assert.equal(label("system design"), "System design");
  assert.equal(label("branching-and-merging"), "Branching-and-merging");
});

test("options ignore missing values and are ordered deterministically", () => {
  const a = buildTaxonomyOptions(["technical", undefined, "", null, "Behavioral", "Technical"]);
  const b = buildTaxonomyOptions(["Technical", "Behavioral", "technical"]);
  assert.deepEqual(a, b);
  assert.deepEqual(a.map((o) => o.value), ["behavioral", "technical"]);
});

test("a single stored type still yields a single option (filter stays hidden)", () => {
  assert.equal(buildTaxonomyOptions(["technical", "Technical", "TECHNICAL"]).length, 1);
});

// --- Client-side matching ------------------------------------------------------

const QUESTIONS = [
  { _id: "1", question: "What is a closure?", level: "easy", type: "Technical" },
  { _id: "2", question: "Explain the event loop", level: "medium", type: "technical" },
  { _id: "3", question: "What is hoisting?", level: "easy", type: "Conceptual" },
  { _id: "4", question: "Describe a conflict", level: "junior", type: "behavioral" },
  { _id: "5", question: "Legacy without type", level: "hard" },
];

const run = (filters) =>
  QUESTIONS.filter((q) => matchesQuestionFilters(q, { level: "", type: "", search: "", ...filters })).map((q) => q._id);

test("type filter matches every case variant of the selected type", () => {
  assert.deepEqual(run({ type: "technical" }), ["1", "2"]);
  assert.deepEqual(run({ type: "conceptual" }), ["3"]);
});

test("level filter: difficulty and seniority values", () => {
  assert.deepEqual(run({ level: "easy" }), ["1", "3"]);
  assert.deepEqual(run({ level: "junior" }), ["4"]);
  assert.deepEqual(run({ level: "Easy" }), ["1", "3"]);
});

test("search, combined filters, no filters, and missing fields", () => {
  assert.deepEqual(run({ search: "WHAT IS" }), ["1", "3"]);
  assert.deepEqual(run({ level: "easy", type: "technical" }), ["1"]);
  assert.deepEqual(run({}), ["1", "2", "3", "4", "5"]);
  assert.deepEqual(run({ type: "technical", level: "hard" }), [], "legacy question without a type never matches a type filter");
  assert.equal(matchesQuestionFilters({ level: "easy" }, { level: "", type: "", search: "x" }), false);
});

// --- Server-side Mongo filters ---------------------------------------------------

const AUDIT_CATEGORIES = ["CSS", "HTML", "Java", "Javascript", "Node", "Node.js", "Python", "git", "react"];
const matches = (regex) => AUDIT_CATEGORIES.filter((c) => regex.test(c));

test("legacy category values stay reachable under the canonical page", () => {
  assert.deepEqual(storedCategoryValues("interview", "Node"), ["Node", "Node.js"]);
  assert.deepEqual(matches(buildQuestionFilter({ model: "interview", category: "Node" }).category.$regex), ["Node", "Node.js"]);
  assert.deepEqual(matches(buildQuestionFilter({ model: "interview", category: "React" }).category.$regex), ["react"]);
  assert.deepEqual(matches(buildQuestionFilter({ model: "interview", category: "git" }).category.$regex), ["git"]);
});

test("category matching does not merge unrelated categories", () => {
  assert.deepEqual(matches(buildQuestionFilter({ model: "interview", category: "Java" }).category.$regex), ["Java"]);
  assert.deepEqual(matches(buildQuestionFilter({ model: "interview", category: "Javascript" }).category.$regex), ["Javascript"]);
  // Profession categories have no legacy aliases; "Node" alias is interview-only.
  assert.deepEqual(storedCategoryValues("profession", "frontend"), ["frontend"]);
  assert.deepEqual(storedCategoryValues("profession", "Node"), ["Node"]);
});

test("values are escaped: '.' in Node.js is literal, metacharacters cannot inject", () => {
  const node = caseInsensitiveExact(["Node.js"]);
  assert.ok(node.test("node.js"));
  assert.ok(!node.test("NodeXjs"));
  const hostile = caseInsensitiveExact(["a|.*"]);
  assert.ok(hostile.test("a|.*"));
  assert.ok(!hostile.test("a") && !hostile.test("anything"));
  assert.equal(escapeRegExp("C++ (v1)"), "C\\+\\+ \\(v1\\)");
  assert.throws(() => caseInsensitiveExact([]));
});

test("level/type filters stay anchored and case-insensitive (pre-migration behaviour)", () => {
  const f = buildQuestionFilter({ model: "interview", category: "Python", level: "easy", type: "technical" });
  assert.equal(f.category.$regex.flags, "i");
  assert.ok(f.type.$regex.test("Technical") && f.type.$regex.test("technical"));
  assert.ok(!f.type.$regex.test("technical debt"));
  assert.ok(f.level.$regex.test("EASY") && !f.level.$regex.test("easy-ish"));
  assert.deepEqual(Object.keys(buildQuestionFilter({ model: "profession" })), []);
});

// --- Difficulty/type hub breakdown ----------------------------------------------

// Mirrors lib/seo/categories.ts findCategoryByDbValue for the audited values.
const REGISTRY = {
  html: "HTML", css: "CSS", javascript: "JavaScript", react: "React", java: "Java",
  node: "Node.js", git: "Git", python: "Python",
};
const ORDER = ["html", "css", "javascript", "react", "java", "next", "node", "git", "data-analytics", "python"];
const resolve = (stored) => {
  if (!stored) return undefined;
  const slug = stored.toLowerCase() === "node.js" ? "node" : stored.toLowerCase();
  return REGISTRY[slug] ? { slug, name: REGISTRY[slug] } : undefined;
};

// Real "easy" totals from the audit.
const EASY_ROWS = [
  { category: "Java", count: 19, sampleQuestions: ["j1", "j2"] },
  { category: "Node", count: 26, sampleQuestions: ["n1", "n2"] },
  { category: "CSS", count: 18, sampleQuestions: ["c1", "c2"] },
  { category: "Javascript", count: 32, sampleQuestions: ["js1", "js2"] },
  { category: "Python", count: 32, sampleQuestions: ["p1", "p2"] },
  { category: "HTML", count: 25, sampleQuestions: ["h1", "h2"] },
  { category: "Node.js", count: 1, sampleQuestions: ["legacy"] },
  { category: "react", count: 23, sampleQuestions: ["r1", "r2"] },
  { category: "git", count: 8, sampleQuestions: ["g1", "g2"] },
];

test("breakdown reports every category with its full count", () => {
  const { total, groups } = mergeCategoryBreakdown(EASY_ROWS, resolve, ORDER);
  assert.equal(total, 184, "same as countDocuments for level=easy");
  assert.deepEqual(
    groups.map((g) => `${g.slug}:${g.count}`),
    ["html:25", "css:18", "javascript:32", "react:23", "java:19", "node:27", "git:8", "python:32"]
  );
  assert.equal(groups.reduce((s, g) => s + g.count, 0), total);
});

test("legacy Node.js rows merge into Node, canonical samples first", () => {
  const node = mergeCategoryBreakdown(EASY_ROWS, resolve, ORDER).groups.find((g) => g.slug === "node");
  assert.equal(node.name, "Node.js");
  assert.deepEqual(node.sampleQuestions, ["n1", "n2"]);
});

test("categories without a page count toward the total but get no card", () => {
  const { total, groups } = mergeCategoryBreakdown(
    [...EASY_ROWS, { category: "Cobol", count: 3, sampleQuestions: ["x"] }, { category: null, count: 1, sampleQuestions: [] }],
    resolve,
    ORDER
  );
  assert.equal(total, 188);
  assert.ok(!groups.some((g) => g.slug === "cobol"));
});

test("breakdown order does not depend on database row order", () => {
  const a = mergeCategoryBreakdown(EASY_ROWS, resolve, ORDER);
  const b = mergeCategoryBreakdown([...EASY_ROWS].reverse(), resolve, ORDER);
  assert.deepEqual(a, b);
  assert.deepEqual(mergeCategoryBreakdown([], resolve, ORDER), { total: 0, groups: [] });
});
