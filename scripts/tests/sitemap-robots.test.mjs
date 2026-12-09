/**
 * Sitemap + robots regressions (SEO Phase 0, audit 2026-12-01).
 *
 * - Node.js questions are stored as "Node.js" (a legacy value of the "node"
 *   registry entry). The sitemap matched only `dbCategory` ("Node"), so the 4
 *   indexable Node.js URLs were missing while the pages said "index, follow".
 * - robots: search and user-requested AI fetchers are allowed on public
 *   content; training crawlers are not; private paths stay disallowed for
 *   every allowed group (named groups do not inherit the `*` group).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { LANGUAGE_CATEGORIES, PROFESSION_CATEGORIES } from "@/lib/seo/categories";
import { categoryDbKeys, categoryEntries, dedupeEntries } from "@/lib/seo/sitemapEntries";
import {
  PRIVATE_PATHS,
  SEARCH_AND_USER_AGENTS,
  TRAINING_AGENTS,
  robotsRules,
} from "@/lib/seo/robotsPolicy";

const BASE = "https://www.devvlt.com/interview/language-specific";
const d = (s) => new Date(s);

/** Rows shaped like getQuestionStats(): lowercased category/level/type. */
function row(category, level, count, type = "", lastModified = d("2026-11-01T00:00:00Z")) {
  return { category, level, type, count, lastModified };
}

// Mirrors the production shape (counts verified 2026-12-02, read-only).
const rows = [
  row("node.js", "easy", 20),
  row("node.js", "medium", 20),
  row("node.js", "hard", 10, "", d("2026-11-20T00:00:00Z")),
  row("next.js", "easy", 20),
  row("next.js", "medium", 20),
  row("next.js", "hard", 10),
  row("react", "easy", 23),
  row("react", "medium", 57),
  row("react", "hard", 20),
  row("react", "", 6, "technical"),
  row("python", "easy", 20),
  row("python", "medium", 20),
  row("python", "hard", 10),
  row("java", "easy", 20),
  row("typescript", "easy", 16),
  row("git", "easy", 8),
  row("git", "hard", 3), // below the gate: must stay out
];

const urls = () => categoryEntries("language", LANGUAGE_CATEGORIES, rows).entries.map((e) => e.url);

test("node registry entry matches questions stored as 'Node.js'", () => {
  const node = LANGUAGE_CATEGORIES.find((c) => c.slug === "node");
  assert.ok(categoryDbKeys(node).has("node.js"));
  assert.ok(categoryDbKeys(node).has("node"));
});

test("indexable Node.js pages are in the sitemap at canonical URLs", () => {
  const list = urls();
  for (const path of ["node", "node/easy", "node/medium", "node/hard"]) {
    assert.ok(list.includes(`${BASE}/${path}`), `missing ${path}`);
  }
  assert.ok(!list.some((u) => /node\.js|nodejs/i.test(u)), "non-canonical node URL listed");
});

test("Node.js hub lastModified is the real latest question date", () => {
  const { entries } = categoryEntries("language", LANGUAGE_CATEGORIES, rows);
  const hub = entries.find((e) => e.url === `${BASE}/node`);
  assert.equal(hub.lastModified.toISOString(), "2026-11-20T00:00:00.000Z");
});

test("existing categories are preserved", () => {
  const list = urls();
  for (const path of ["next", "next/hard", "react", "react/medium", "react/technical", "python", "java", "typescript", "git"]) {
    assert.ok(list.includes(`${BASE}/${path}`), `missing ${path}`);
  }
});

test("pages under the indexability gate and empty categories are excluded", () => {
  const list = urls();
  assert.ok(!list.includes(`${BASE}/git/hard`), "git/hard has 3 questions");
  assert.ok(!list.includes(`${BASE}/java/medium`), "java/medium has no rows in fixture");
  assert.ok(!list.includes(`${BASE}/data-analytics`), "empty category listed");
  assert.ok(!list.some((u) => u.endsWith("/behavioral")), "empty behavioral filter listed");
});

test("no duplicate sitemap URLs", () => {
  const list = urls();
  assert.equal(new Set(list).size, list.length);
  const deduped = dedupeEntries([{ url: "a" }, { url: "b" }, { url: "a" }]);
  assert.deepEqual(deduped.map((e) => e.url), ["a", "b"]);
});

test("profession categories still match their stored dbCategory", () => {
  const prof = [row("backend", "junior", 15), row("backend", "mid", 20), row("datascience", "junior", 0)];
  const list = categoryEntries("profession", PROFESSION_CATEGORIES, prof).entries.map((e) => e.url);
  assert.ok(list.includes("https://www.devvlt.com/interview/by-profession/backend/mid"));
  assert.ok(!list.some((u) => u.includes("datascience")));
});

// ---------------- robots ----------------

const groups = robotsRules();
const agentsOf = (g) => [].concat(g.userAgent);
const groupFor = (agent) => groups.find((g) => agentsOf(g).includes(agent));

test("search and user-requested AI fetchers are allowed with private paths disallowed", () => {
  for (const agent of ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot"]) {
    assert.ok(SEARCH_AND_USER_AGENTS.includes(agent), agent);
    const g = groupFor(agent);
    assert.ok([].concat(g.allow).includes("/"), `${agent} not allowed on /`);
    for (const p of ["/admin", "/api", "/sign-in", "/sign-up", "/profile", "/billing", "/hub", "/ai"]) {
      assert.ok([].concat(g.disallow).includes(p), `${agent} may crawl ${p}`);
    }
  }
});

test("default group keeps private paths disallowed", () => {
  const g = groupFor("*");
  assert.deepEqual([].concat(g.disallow), PRIVATE_PATHS);
});

test("training crawlers and Google-Extended are disallowed site-wide", () => {
  for (const agent of ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended"]) {
    assert.ok(TRAINING_AGENTS.includes(agent), agent);
    assert.equal(groupFor(agent).disallow, "/");
    assert.equal(groupFor(agent).allow, undefined);
  }
});

test("no agent appears in more than one group; retired Anthropic tokens removed", () => {
  const all = groups.flatMap(agentsOf);
  assert.equal(new Set(all).size, all.length);
  assert.ok(!all.includes("anthropic-ai"));
  assert.ok(!all.includes("Claude-Web"));
});
