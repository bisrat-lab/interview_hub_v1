/**
 * Role registry, browse-page catalog and role search.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { ROLE_REGISTRY, PROPOSED_ROLES, ROLE_GROUPS } from "../../constants/roleCategories.ts";
import { PROFESSION_CATEGORIES, findCategory } from "../../lib/seo/categories.ts";
import { buildRoleCatalog, summarizeRoleCatalog } from "../../lib/interview/roleCatalog.ts";
import { searchRoles, normalizeSearchText } from "../../lib/interview/roleSearch.ts";

// Shape of getRoleQuestionStats(): keyed by exact stored category.
const STATS = {
  frontend: { total: 50, levels: { junior: 15, mid: 20, senior: 15 } },
  fullstack: { total: 50, levels: { junior: 15, mid: 20, senior: 15 } },
  sp: { total: 56, levels: { junior: 12, mid: 29, senior: 15 } },
  mulesoft: { total: 53, levels: { junior: 14, mid: 29, senior: 10 } },
  // Different case: the role page queries exactly "frontend", so this must not count.
  Frontend: { total: 7, levels: { junior: 7 } },
};

const PREVIOUS_ROUTES = {
  frontend: ["frontend", "Frontend Developer"],
  sp: ["sp", "SharePoint Developer"],
  mulesoft: ["mulesoft", "MuleSoft Developer"],
  backend: ["backend", "Backend Developer"],
  fullstack: ["fullstack", "Full-Stack Developer"],
  devops: ["devops", "DevOps Engineer"],
  software: ["software", "Software Engineer"],
  datascience: ["datascience", "Data Scientist"],
  cloud: ["cloud", "Cloud Engineer"],
  mobile: ["mobile", "Mobile Developer"],
  uiux: ["uiux", "UI/UX Designer"],
  cybersecurity: ["cybersecurity", "Cybersecurity Specialist"],
  "data-analytics": ["Data Analytics", "Data Analyst"],
};

test("existing role routes keep their slug, dbCategory and display name", () => {
  assert.equal(PROFESSION_CATEGORIES.length, Object.keys(PREVIOUS_ROUTES).length);
  for (const [slug, [dbCategory, name]] of Object.entries(PREVIOUS_ROUTES)) {
    const c = findCategory("profession", slug);
    assert.ok(c, `missing route ${slug}`);
    assert.equal(c.slug, slug);
    assert.equal(c.dbCategory, dbCategory, slug);
    assert.equal(c.name, name, slug);
  }
  assert.equal(findCategory("profession", "Data Analytics")?.slug, "data-analytics");
});

test("proposed roles get no route", () => {
  for (const role of PROPOSED_ROLES) {
    assert.equal(findCategory("profession", role.id), undefined, role.id);
  }
});

test("every role belongs to a known group; ids are unique", () => {
  const groups = new Set(ROLE_GROUPS.map((g) => g.id));
  const ids = [...ROLE_REGISTRY.map((r) => r.slug), ...PROPOSED_ROLES.map((r) => r.id)];
  assert.equal(new Set(ids).size, ids.length);
  for (const r of [...ROLE_REGISTRY, ...PROPOSED_ROLES]) assert.ok(groups.has(r.group), r.name);
});

test("availability and counts come from live stats, exact category match", () => {
  const catalog = buildRoleCatalog(STATS);
  const byId = Object.fromEntries(catalog.map((r) => [r.id, r]));

  assert.equal(byId.frontend.status, "available");
  assert.equal(byId.frontend.questionCount, 50, "case variant 'Frontend' not counted");
  assert.equal(byId.frontend.href, "/interview/by-profession/frontend");
  assert.deepEqual(
    byId.frontend.levels.map((l) => [l.level, l.label, l.count, l.href]),
    [
      ["junior", "Junior", 15, "/interview/by-profession/frontend/junior"],
      ["mid", "Mid-Level", 20, "/interview/by-profession/frontend/mid"],
      ["senior", "Senior", 15, "/interview/by-profession/frontend/senior"],
    ]
  );

  // Previously hardcoded as "45 Qs"; no questions in the database -> not linked.
  assert.equal(byId.datascience.status, "coming-soon");
  assert.equal(byId.datascience.href, null);
  assert.equal(byId.datascience.featured, false, "featured requires questions");

  // Previously shown as "Coming Soon" despite having questions.
  assert.equal(byId.fullstack.status, "available");

  for (const r of catalog.filter((r) => r.proposed)) {
    assert.equal(r.status, "coming-soon");
    assert.equal(r.href, null);
    assert.equal(r.questionCount, 0);
  }

  assert.deepEqual(summarizeRoleCatalog(catalog), {
    availableRoles: 4,
    upcomingRoles: ROLE_REGISTRY.length + PROPOSED_ROLES.length - 4,
    totalQuestions: 209,
  });
});

test("levels with zero questions are omitted", () => {
  const catalog = buildRoleCatalog({ backend: { total: 3, levels: { junior: 3 } } });
  const backend = catalog.find((r) => r.id === "backend");
  assert.deepEqual(backend.levels.map((l) => l.level), ["junior"]);
});

test("no stats at all -> nothing is linked", () => {
  const catalog = buildRoleCatalog({});
  assert.ok(catalog.every((r) => r.status === "coming-soon" && r.href === null));
});

const ids = (matches) => matches.map((m) => m.entry.id);

test("search: skills map to curated roles", () => {
  const catalog = buildRoleCatalog(STATS);
  assert.ok(ids(searchRoles(catalog, "React")).includes("frontend"));
  assert.ok(ids(searchRoles(catalog, "api")).includes("backend"));
  const aws = ids(searchRoles(catalog, "AWS"));
  assert.ok(aws.includes("cloud") && aws.includes("devops"));
  assert.equal(searchRoles(catalog, "React").find((m) => m.entry.id === "frontend").matchedTerm, "React");
});

test("search: names, aliases, category, proposed roles", () => {
  const catalog = buildRoleCatalog(STATS);
  assert.equal(ids(searchRoles(catalog, "frontend"))[0], "frontend");
  assert.ok(ids(searchRoles(catalog, "front-end")).includes("frontend"));
  assert.ok(ids(searchRoles(catalog, "sre")).includes("sre"));
  assert.ok(ids(searchRoles(catalog, "SharePoint")).includes("sp"));
  assert.ok(ids(searchRoles(catalog, "enterprise")).includes("mulesoft"));
  assert.deepEqual(searchRoles(catalog, "zzzz"), []);
});

test("search: available roles first; group filter", () => {
  const catalog = buildRoleCatalog(STATS);
  const results = searchRoles(catalog, "sql");
  const firstUpcoming = results.findIndex((m) => m.entry.status !== "available");
  assert.ok(firstUpcoming > 0);
  assert.ok(results.slice(firstUpcoming).every((m) => m.entry.status !== "available"));

  const data = searchRoles(catalog, "", "data-ai");
  assert.ok(data.length > 0 && data.every((m) => m.entry.group === "data-ai"));
  assert.equal(searchRoles(catalog, "", "all").length, catalog.length);
});

test("search: short queries prefix-match words, not mid-word substrings", () => {
  const catalog = buildRoleCatalog(STATS);
  // "oud" must not match "Cloud" mid-word; "clo" prefix does.
  assert.ok(!ids(searchRoles(catalog, "oud")).includes("cloud"));
  assert.ok(ids(searchRoles(catalog, "clo")).includes("cloud"));
  assert.equal(normalizeSearchText(" Node.js, C#  .NET. "), "node.js c# .net");
});

// ---- Two-level career browser ----------------------------------------------

import { groupRoleCatalog, findRoleGroup } from "../../lib/interview/roleCatalog.ts";

const EXPECTED_PATHS = {
  "web-software": ["Frontend Developer", "Backend Developer", "Full-Stack Developer", "Software Engineer", "Mobile Developer"],
  "cloud-devops": ["DevOps Engineer", "Cloud Engineer", "Site Reliability Engineer"],
  "data-ai": ["Data Analyst", "Data Scientist", "Data Engineer", "Machine Learning Engineer"],
  "security-quality": ["Cybersecurity Specialist", "QA Engineer", "Automation Test Engineer"],
  enterprise: ["SharePoint Developer", "MuleSoft Developer"],
  "design-product": ["UI/UX Designer", "Product Designer"],
};

test("career categories: six paths, approved roles in approved order", () => {
  const categories = groupRoleCatalog(buildRoleCatalog(STATS));
  assert.deepEqual(
    categories.map((c) => c.name),
    [
      "Web & Software Development",
      "Cloud, DevOps & Infrastructure",
      "Data & Artificial Intelligence",
      "Cybersecurity & Quality",
      "Enterprise & Integration",
      "Design & Product",
    ]
  );
  for (const c of categories) assert.deepEqual(c.roles.map((r) => r.name), EXPECTED_PATHS[c.id], c.id);
});

test("career categories: counts come only from available roles", () => {
  const byId = Object.fromEntries(groupRoleCatalog(buildRoleCatalog(STATS)).map((c) => [c.id, c]));
  assert.equal(byId["web-software"].availableRoles, 2);
  assert.equal(byId["web-software"].totalQuestions, 100);
  assert.equal(byId.enterprise.availableRoles, 2);
  assert.equal(byId.enterprise.totalQuestions, 109);
  assert.equal(byId["data-ai"].availableRoles, 0);
  assert.equal(byId["data-ai"].totalQuestions, 0);
});

test("a role becomes available as soon as it has questions", () => {
  const before = groupRoleCatalog(buildRoleCatalog({})).find((c) => c.id === "data-ai");
  assert.ok(before.roles.every((r) => r.status === "coming-soon" && r.href === null && r.questionCount === 0));
  const after = groupRoleCatalog(buildRoleCatalog({ "Data Analytics": { total: 4, levels: { junior: 4 } } }))
    .find((c) => c.id === "data-ai");
  const analyst = after.roles.find((r) => r.id === "data-analytics");
  assert.equal(analyst.status, "available");
  assert.equal(analyst.href, "/interview/by-profession/data-analytics");
});

test("every role and category has a card tagline and glyph", () => {
  for (const r of [...ROLE_REGISTRY, ...PROPOSED_ROLES]) {
    assert.ok(r.tagline && r.tagline.length <= 90, `${r.name} tagline`);
    assert.ok(r.glyph, `${r.name} glyph`);
  }
  for (const g of ROLE_GROUPS) assert.ok(g.glyph, g.id);
});

test("?category= parsing accepts only known ids", () => {
  assert.equal(findRoleGroup("data-ai")?.id, "data-ai");
  assert.equal(findRoleGroup(undefined), undefined);
  assert.equal(findRoleGroup("nope"), undefined);
  assert.equal(findRoleGroup(""), undefined);
  assert.equal(findRoleGroup("__proto__"), undefined);
  assert.equal(findRoleGroup(["data-ai", "enterprise"]), undefined);
});
