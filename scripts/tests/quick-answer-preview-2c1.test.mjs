/**
 * SEO Phase 2C-1 — Medium-level quick-answer scopes for JavaScript,
 * TypeScript, Python and Node.js (activated 2026-12-07 after editorial review).
 *
 * Proves: the shipped config approves exactly the editorially approved IDs
 * (31: JS 8, TS 8, Python 7, Node 8) and keeps the Python logging answer
 * pending (never served or read, even if its stored text is later edited to
 * the proposed revision); each reviewed set is valid against the real data (8
 * distinct topics, Medium, not fully free, fingerprints match); and for the
 * shipped scopes the existing guarantees hold: exact counts, stable, fingerprint-gated,
 * one canonical set across routes, free questions untouched, protected fields
 * and JSON-LD clean, signed-in users unaffected, and every switch (global,
 * per-scope code flag, per-scope env) turns it off. Also covers the hub ->
 * level links.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE,
  QUICK_ANSWER_PREVIEW_PILOT,
  fingerprintQuickAnswer,
  getEnvDisabledScopeIds,
  getPilotCandidateIds,
  isQuickAnswerPreviewScopeEnabled,
  selectGuestQuickAnswerPreviews,
} from "../../lib/access/quickAnswerPreview.ts";
import { getGuestInitialVisibleCount, getPublicQuestions, redactQuestionsForViewer } from "../../lib/interview/redaction.ts";
import { selectGuestPublicQuestionIds, sortQuestionsBeginnerFirst } from "../../lib/data/questionQuery.ts";
import { generateFAQSchema } from "../../lib/seo/structured-data.ts";
import { matchesQuestionFilters, taxonomyKey } from "../../lib/interview/taxonomy.ts";
import { buildCategoryLevelLinks } from "../../lib/interview/levelLinks.ts";
import { DIFFICULTY_LEVELS, LANGUAGE_CATEGORIES } from "../../lib/seo/categories.ts";
import CategoryLevelLinks from "../../components/question/CategoryLevelLinks.tsx";
import { nextCategory } from "./fixtures/pilotCategories.mjs";
import { javascriptCategory, typescriptCategory, pythonCategory, nodeCategory } from "./fixtures/phase2c1Categories.mjs";

const h = React.createElement;
const NO_ENV = {};

// Editorial decisions (docs/SEO_PHASE2C1_ACTIVATION_REPORT.md), in review-sheet order.
// Pinned here so any config change to an approved list must also change this test.
const DECISIONS = {
  "interview:javascript:medium": {
    approved: ["6b05c89818f08f55fb973ffe", "6b05c89818f08f55fb973fff", "6b05c89818f08f55fb974001", "6b05c89818f08f55fb974003",
      "6b05c89818f08f55fb974008", "6b05c89818f08f55fb974005", "6b05c89818f08f55fb974004", "6b05c89818f08f55fb974006"],
    pending: [],
  },
  "interview:typescript:medium": {
    approved: ["6afb56d3c22a4ae56efca37a", "6afb56d3c22a4ae56efca391", "6afb56d3c22a4ae56efca379", "6afb56d3c22a4ae56efca384",
      "6afb56d3c22a4ae56efca390", "6afb56d3c22a4ae56efca396", "6afb56d3c22a4ae56efca38b", "6afb56d3c22a4ae56efca395"],
    pending: [],
  },
  "interview:python:medium": {
    approved: ["6b04606cbfcc7d8e90cfde5c", "6b04606cbfcc7d8e90cfde5f", "6b04606cbfcc7d8e90cfde5e", "6b04606cbfcc7d8e90cfde66",
      "6b04606cbfcc7d8e90cfde6d", "6b04606cbfcc7d8e90cfde63", "6b04606cbfcc7d8e90cfde62"],
    pending: ["6b04606cbfcc7d8e90cfde6c"], // logging: Revise
  },
  "interview:node:medium": {
    approved: ["6b0464233c4b66606bbf94ad", "6b0464233c4b66606bbf94b9", "6b0464233c4b66606bbf94b0", "6b0464233c4b66606bbf94b6",
      "6b0464233c4b66606bbf94ba", "6b0464233c4b66606bbf94b5", "6b0464233c4b66606bbf94be", "6b0464233c4b66606bbf94b8"],
    pending: [],
  },
};
const PYTHON_LOGGING_ID = "6b04606cbfcc7d8e90cfde6c";
const PYTHON_LOGGING_REVISED =
  "Python's logging module records diagnostic messages with severity levels, timestamps, and configurable handlers. Unlike print, it can send messages to files or centralized logging systems and filter them by level. I log useful context without exposing passwords or tokens, and I use logger.exception() inside exception handlers when I need a traceback.";

const CASES = [
  { scopeId: "interview:javascript:medium", slug: "javascript", data: javascriptCategory },
  { scopeId: "interview:typescript:medium", slug: "typescript", data: typescriptCategory },
  { scopeId: "interview:python:medium", slug: "python", data: pythonCategory },
  { scopeId: "interview:node:medium", slug: "node", data: nodeCategory },
].map((c) => {
  const scope = QUICK_ANSWER_PREVIEW_PILOT.scopes.find((s) => s.id === c.scopeId);
  const registry = LANGUAGE_CATEGORIES.find((l) => l.slug === c.slug);
  const count = DECISIONS[c.scopeId].approved.length;
  // Everything that went through editorial review for this scope (approved + still pending).
  const reviewed = [...scope.approved, ...(scope.pending ?? [])];
  return { ...c, scope, dbCategory: registry.dbCategory, count, reviewed };
});

/** The configuration exactly as shipped. */
const SHIPPED = QUICK_ANSWER_PREVIEW_PILOT;

const PREVIEW_KEYS = ["_id", "question", "category", "level", "type", "likes", "quickAnswer", "answer", "quickAnswerPreview", "isLocked"];
const PROTECTED_KEYS = ["detailedExplanation", "codeExample", "codeExplanation", "realWorldExample",
  "commonMistakes", "followUpQuestions", "references", "description", "codeLanguage", "tags", "contentVersion", "reviewStatus"];

function access(c, opts = {}) {
  const publicIds = selectGuestPublicQuestionIds(c.data, "interview");
  const previews = selectGuestQuickAnswerPreviews(c.data, "interview", c.dbCategory, { fullyPublicIds: publicIds, enabled: true, env: NO_ENV, ...opts });
  return { publicIds, previews };
}

function routes(data) {
  const all = sortQuestionsBeginnerFirst(data, "interview");
  const pages = { main: all };
  for (const level of DIFFICULTY_LEVELS) {
    // Level pages order by likes within the level (sortBy: "beginnerFirst").
    pages[level] = sortQuestionsBeginnerFirst(data, "interview", "likes").filter((q) => matchesQuestionFilters(q, { level, type: "", search: "" }));
  }
  for (const type of new Set(data.map((q) => taxonomyKey(q.type)))) pages[`type:${type}`] = all.filter((q) => taxonomyKey(q.type) === type);
  return pages;
}

// --- Shipped configuration: exactly the editorial decisions ---------------------------

test("shipped config: the four Phase 2C-1 scopes are enabled with exactly the approved IDs", () => {
  for (const c of CASES) {
    assert.ok(c.scope, c.scopeId);
    assert.equal(c.scope.enabled, true, c.scopeId);
    assert.deepEqual(c.scope.approved.map((a) => a.id), DECISIONS[c.scopeId].approved, `${c.scopeId}: approved list`);
    assert.deepEqual((c.scope.pending ?? []).map((a) => a.id), DECISIONS[c.scopeId].pending, `${c.scopeId}: pending list`);
    assert.ok(c.scope.approved.length <= QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE);
    assert.equal(c.scope.level, "medium");
    assert.equal(c.scope.path, `/interview/language-specific/${c.slug}/medium`);
    assert.equal(taxonomyKey(c.scope.dbCategory), taxonomyKey(c.dbCategory), "scope must use the registry dbCategory");
  }
  const total = CASES.reduce((n, c) => n + c.scope.approved.length, 0);
  assert.equal(total, 31);
  const ids = QUICK_ANSWER_PREVIEW_PILOT.scopes.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length, "scope ids are unique");
  // No other scope was switched on by this activation.
  assert.deepEqual(
    QUICK_ANSWER_PREVIEW_PILOT.scopes.filter((s) => s.enabled && s.approved.length > 0).map((s) => s.id).sort(),
    ["interview:javascript:medium", "interview:next:medium", "interview:node:medium", "interview:python:medium", "interview:typescript:medium"]
  );
});

test("pending entries are never exposed and never read from the database", () => {
  for (const c of CASES) {
    const pendingIds = (c.scope.pending ?? []).map((a) => a.id);
    const { previews } = access(c);
    const candidates = getPilotCandidateIds("interview", c.dbCategory, SHIPPED, true, NO_ENV);
    for (const id of pendingIds) {
      assert.equal(previews.has(id), false, `${c.scopeId}: pending ${id} served`);
      assert.equal(candidates.includes(id), false, `${c.scopeId}: pending ${id} read`);
    }
    // A scope with only pending entries serves nothing, even when switched on.
    const onlyPending = {
      ...SHIPPED,
      scopes: SHIPPED.scopes.map((s) => (s.id === c.scopeId ? { ...s, enabled: true, approved: [], pending: c.reviewed } : s)),
    };
    assert.equal(access(c, { pilot: onlyPending }).previews.size, 0, `${c.scopeId} enabled with only pending`);
    assert.deepEqual(getPilotCandidateIds("interview", c.dbCategory, onlyPending, true, NO_ENV), []);
  }
});

test("Python logging (Revise) stays locked for guests, before and after its text is revised in MongoDB", () => {
  const c = CASES.find((x) => x.scopeId === "interview:python:medium");
  const stored = c.data.find((q) => q._id === PYTHON_LOGGING_ID);
  assert.ok(stored, "logging question in fixture");
  const pending = c.scope.pending.find((a) => a.id === PYTHON_LOGGING_ID);
  assert.equal(pending.quickAnswerSha256, fingerprintQuickAnswer(stored.quickAnswer), "pending pins the original (unapproved) text");
  assert.notEqual(fingerprintQuickAnswer(PYTHON_LOGGING_REVISED), pending.quickAnswerSha256);
  assert.ok(!c.scope.approved.some((a) => a.id === PYTHON_LOGGING_ID));

  const revised = c.data.map((q) => (q._id === PYTHON_LOGGING_ID ? { ...q, quickAnswer: PYTHON_LOGGING_REVISED } : q));
  for (const data of [c.data, revised]) {
    const { publicIds, previews } = access({ ...c, data });
    assert.equal(previews.size, 7);
    assert.equal(previews.has(PYTHON_LOGGING_ID), false);
    const guest = redactQuestionsForViewer(sortQuestionsBeginnerFirst(data, "interview"), false, publicIds, previews);
    const q = guest.find((x) => x._id === PYTHON_LOGGING_ID);
    assert.equal(q.isLocked, true);
    assert.equal("quickAnswer" in q, false);
    assert.equal(q.quickAnswerPreview, undefined);
  }
});

test("Next.js Medium pilot is unaffected by the new scopes", () => {
  const publicIds = selectGuestPublicQuestionIds(nextCategory, "interview");
  const previews = selectGuestQuickAnswerPreviews(nextCategory, "interview", "Next.js", { fullyPublicIds: publicIds, enabled: true, env: NO_ENV });
  const next = QUICK_ANSWER_PREVIEW_PILOT.scopes.find((s) => s.id === "interview:next:medium");
  assert.equal(next.enabled, true);
  assert.deepEqual([...previews.keys()], next.approved.map((a) => a.id));
  assert.equal(previews.size, 8);
});

// --- Proposed sets are valid against the real data ---------------------------------

test("each reviewed set: 8 distinct IDs and topics, Medium, not fully free, fingerprints match the stored text", () => {
  for (const c of CASES) {
    const free = new Set(selectGuestPublicQuestionIds(c.data, "interview"));
    const pending = c.reviewed;
    assert.equal(new Set(pending.map((a) => a.id)).size, 8, c.scopeId);
    assert.equal(new Set(pending.map((a) => a.topic)).size, 8, `${c.scopeId}: topics must be distinct`);
    for (const a of pending) {
      const q = c.data.find((x) => x._id === a.id);
      assert.ok(q, `${c.scopeId}: ${a.id} exists`);
      assert.equal(taxonomyKey(q.level), "medium", a.id);
      assert.equal(q.contentVersion, 2, a.id);
      assert.ok(!free.has(a.id), `${a.id} is already fully free`);
      assert.equal(fingerprintQuickAnswer(q.quickAnswer), a.quickAnswerSha256, `${a.id}: fingerprint`);
      assert.doesNotMatch(q.quickAnswer, /illustrative/i, `${a.id}: behavioral template`);
    }
    // At least three different question styles per scope.
    const types = new Set(pending.map((a) => taxonomyKey(c.data.find((x) => x._id === a.id).type)));
    assert.ok(types.size >= 3, `${c.scopeId}: types=${[...types]}`);
  }
});

test("no pending ID appears in two scopes, and pending never overlaps approved", () => {
  const seen = new Set();
  for (const s of QUICK_ANSWER_PREVIEW_PILOT.scopes) {
    const approvedIds = new Set(s.approved.map((a) => a.id));
    for (const a of s.pending ?? []) {
      assert.ok(!approvedIds.has(a.id), `${s.id}: ${a.id} both pending and approved`);
      assert.ok(!seen.has(a.id), `${a.id} pending twice`);
      seen.add(a.id);
    }
  }
});

// --- Behaviour once approved (simulated) ---------------------------------------------

test("shipped scope: exactly the approved previews, in allowlist order, text = stored quickAnswer", () => {
  for (const c of CASES) {
    const pilot = SHIPPED;
    const { previews } = access(c, { pilot });
    assert.equal(previews.size, c.count, c.scopeId);
    assert.deepEqual([...previews.keys()], DECISIONS[c.scopeId].approved);
    for (const [id, text] of previews) assert.equal(text, c.data.find((q) => q._id === id).quickAnswer.trim());
    assert.deepEqual(getPilotCandidateIds("interview", c.dbCategory, pilot, true, NO_ENV), DECISIONS[c.scopeId].approved);
  }
});

test("shipped scope: selection is stable across requests, input order and likes", () => {
  for (const c of CASES) {
    const pilot = SHIPPED;
    const base = [...access(c, { pilot }).previews];
    assert.deepEqual([...access(c, { pilot }).previews], base, "second request");
    const variants = [
      [...c.data].reverse(),
      c.data.map((q, i) => ({ ...q, likes: (i * 13) % 7 })),
      [...c.data, { _id: "ffffffffffffffffffffffff", question: "New", level: "medium", type: "Scenario", quickAnswer: "Unreviewed." }],
    ];
    for (const data of variants) assert.deepEqual([...access({ ...c, data }, { pilot }).previews], base, c.scopeId);
  }
});

test("shipped scope: a fingerprint mismatch, empty answer or level move returns the question to locked", () => {
  for (const c of CASES) {
    const pilot = SHIPPED;
    const [edited, emptied, moved] = c.scope.approved.map((a) => a.id);
    const data = c.data.map((q) => {
      if (q._id === edited) return { ...q, quickAnswer: `${q.quickAnswer} (edited)` };
      if (q._id === emptied) return { ...q, quickAnswer: "" };
      if (q._id === moved) return { ...q, level: "hard" };
      return q;
    });
    const { publicIds, previews } = access({ ...c, data }, { pilot });
    assert.equal(previews.size, c.count - 3, c.scopeId);
    const guest = redactQuestionsForViewer(sortQuestionsBeginnerFirst(data, "interview"), false, publicIds, previews);
    for (const id of [edited, emptied, moved]) {
      const q = guest.find((x) => x._id === id);
      assert.equal(q.isLocked, true);
      assert.equal(q.quickAnswerPreview, undefined);
      assert.equal("quickAnswer" in q, false);
    }
  }
});

test("shipped scope: never more than 8, even with a longer allowlist", () => {
  for (const c of CASES) {
    const medium = c.data.filter((q) => taxonomyKey(q.level) === "medium");
    const long = medium.map((q) => ({ id: q._id, quickAnswerSha256: fingerprintQuickAnswer(q.quickAnswer), topic: q._id }));
    const pilot = { ...QUICK_ANSWER_PREVIEW_PILOT, scopes: [{ ...c.scope, enabled: true, approved: long }] };
    assert.ok(long.length > QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE);
    assert.equal(access(c, { pilot }).previews.size, QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE, c.scopeId);
  }
});

test("shipped scope: fully free questions stay fully visible and identical; one permission per question on every route", () => {
  for (const c of CASES) {
    const pilot = SHIPPED;
    const { publicIds, previews } = access(c, { pilot });
    assert.equal(publicIds.length, 8);
    const permission = new Map();
    for (const [route, list] of Object.entries(routes(c.data))) {
      const guest = redactQuestionsForViewer(list, false, publicIds, previews);
      guest.forEach((q, i) => {
        if (publicIds.includes(q._id)) assert.equal(q, list[i], `${c.scopeId} ${route}: free question changed`);
        const p = q.quickAnswerPreview ? "preview" : q.isLocked ? "locked" : "full";
        const prior = permission.get(q._id);
        assert.ok(!prior || prior === p, `${c.scopeId} ${q._id}: ${prior} vs ${p} on ${route}`);
        permission.set(q._id, p);
      });
    }
    const shown = [...permission].filter(([, p]) => p === "preview").map(([id]) => id).sort();
    assert.deepEqual(shown, [...previews.keys()].sort(), `${c.scopeId}: type pages add no previews of their own`);
  }
});

test("shipped scope: guest objects carry only allow-listed keys; no protected content in payload or JSON-LD", () => {
  for (const c of CASES) {
    const pilot = SHIPPED;
    const { publicIds, previews } = access(c, { pilot });
    for (const [route, list] of Object.entries(routes(c.data))) {
      const guest = redactQuestionsForViewer(list, false, publicIds, previews);
      for (const q of guest.filter((x) => x.quickAnswerPreview)) {
        assert.deepEqual(Object.keys(q), PREVIEW_KEYS);
        for (const key of PROTECTED_KEYS) assert.equal(key in q, false, key);
      }
      const payload = JSON.stringify(guest.filter((q) => !publicIds.includes(q._id)));
      assert.doesNotMatch(payload, /SECRET-/, `${c.scopeId} ${route}`);
      for (const q of list) {
        if (!publicIds.includes(q._id) && !previews.has(q._id) && q.quickAnswer) {
          assert.ok(!payload.includes(q.quickAnswer), `${c.scopeId} ${route}: leaked non-approved ${q._id}`);
        }
      }
      const jsonLd = JSON.stringify(generateFAQSchema(getPublicQuestions(list, publicIds)));
      for (const text of previews.values()) assert.ok(!jsonLd.includes(text), `${c.scopeId} ${route}: preview in JSON-LD`);
      assert.doesNotMatch(jsonLd, /SECRET-(DETAILED|CODE|REALWORLD|MISTAKE|FOLLOWUP|REF|DESC)/);
    }
  }
});

test("shipped scope: signed-in users receive the unmodified list", () => {
  for (const c of CASES) {
    const { publicIds, previews } = access(c, { pilot: SHIPPED });
    for (const list of Object.values(routes(c.data))) assert.equal(redactQuestionsForViewer(list, true, publicIds, previews), list);
  }
});

test("shipped scope: the level page's first-load window contains every preview", () => {
  for (const c of CASES) {
    const { previews } = access(c, { pilot: SHIPPED });
    const medium = routes(c.data).medium;
    const window = getGuestInitialVisibleCount(medium, previews);
    const last = Math.max(...medium.map((q, i) => (previews.has(q._id) ? i : -1)));
    assert.ok(window > last, `${c.scopeId}: window=${window} last=${last}`);
  }
});

// --- Switches ---------------------------------------------------------------------------

test("global kill switch disables approved scopes (code flag and env)", () => {
  const all = SHIPPED;
  for (const c of CASES) {
    // `enabled: undefined` -> computed from the pilot + env, exactly as production calls it.
    assert.equal(access(c, { pilot: all, enabled: undefined }).previews.size, c.count, `${c.scopeId} baseline`);
    assert.equal(access(c, { pilot: { ...all, enabled: false }, enabled: undefined }).previews.size, 0, "code flag");
    for (const value of ["off", "false", "0", "disabled"]) {
      assert.equal(access(c, { pilot: all, enabled: undefined, env: { QUICK_ANSWER_PREVIEW_PILOT: value } }).previews.size, 0, `env ${value}`);
    }
    assert.equal(access(c, { pilot: all, enabled: false }).previews.size, 0);
  }
});

test("a single scope can be disabled (code flag or env) without affecting others", () => {
  const all = SHIPPED;
  const [off, ...rest] = CASES;
  // Env switch, case/space tolerant, comma-separated.
  const env = { QUICK_ANSWER_PREVIEW_DISABLED_SCOPES: ` ${off.scopeId.toUpperCase()} , interview:unknown:medium` };
  assert.ok(getEnvDisabledScopeIds(env).has(off.scopeId));
  assert.equal(access(off, { pilot: all, env }).previews.size, 0);
  assert.deepEqual(getPilotCandidateIds("interview", off.dbCategory, all, true, env), []);
  for (const c of rest) assert.equal(access(c, { pilot: all, env }).previews.size, c.count, c.scopeId);
  // Next.js can be switched off the same way.
  const next = QUICK_ANSWER_PREVIEW_PILOT.scopes.find((s) => s.id === "interview:next:medium");
  assert.equal(isQuickAnswerPreviewScopeEnabled(next, { QUICK_ANSWER_PREVIEW_DISABLED_SCOPES: "interview:next:medium" }), false);
  assert.equal(isQuickAnswerPreviewScopeEnabled(next, NO_ENV), true);
  // Code flag.
  const codeOff = { ...all, scopes: all.scopes.map((s) => (s.id === off.scopeId ? { ...s, enabled: false } : s)) };
  assert.equal(access(off, { pilot: codeOff }).previews.size, 0);
  for (const c of rest) assert.equal(access(c, { pilot: codeOff }).previews.size, c.count);
});

test("legacy fallback stays safe: an approved scope never previews a question without a matching quickAnswer", () => {
  for (const c of CASES) {
    const pilot = SHIPPED;
    const legacy = c.data.map((q) => {
      const { quickAnswer, ...rest } = q; // eslint-disable-line @typescript-eslint/no-unused-vars
      return { ...rest, contentVersion: undefined };
    });
    const { publicIds, previews } = access({ ...c, data: legacy }, { pilot });
    assert.equal(previews.size, 0);
    const guest = redactQuestionsForViewer(legacy, false, publicIds, previews);
    assert.ok(guest.filter((q) => !publicIds.includes(q._id)).every((q) => q.isLocked && q.answer === "" && !("quickAnswer" in q)));
  }
});

// --- Hub -> level links -------------------------------------------------------------------

test("hub level links: self-canonical level URLs, counts, and free quick answers from the canonical set", () => {
  const c = CASES[0];
  const base = `/interview/language-specific/${c.slug}`;
  const none = buildCategoryLevelLinks(c.data, new Map(), base, DIFFICULTY_LEVELS);
  assert.deepEqual(none.map((l) => [l.href, l.count, l.freeQuickAnswers]), [
    [`${base}/easy`, 20, 0], [`${base}/medium`, 20, 0], [`${base}/hard`, 10, 0],
  ]);
  const { previews } = access(c, { pilot: SHIPPED });
  const links = buildCategoryLevelLinks(c.data, previews, base, DIFFICULTY_LEVELS);
  assert.deepEqual(links.map((l) => l.freeQuickAnswers), [0, 8, 0]);

  const html = renderToStaticMarkup(h(CategoryLevelLinks, { categoryName: "JavaScript", links }));
  assert.match(html, /<nav aria-label="JavaScript questions by level"/);
  for (const level of DIFFICULTY_LEVELS) assert.ok(html.includes(`href="${base}/${level}"`), level);
  assert.match(html, /8 free quick answers/);
  assert.equal((html.match(/free quick answers/g) || []).length, 1);
  assert.doesNotMatch(renderToStaticMarkup(h(CategoryLevelLinks, { categoryName: "JavaScript", links: none })), /free quick answers/);
  // Empty levels are not linked; an empty category renders nothing.
  assert.equal(renderToStaticMarkup(h(CategoryLevelLinks, { categoryName: "X", links: buildCategoryLevelLinks([], new Map(), base, DIFFICULTY_LEVELS) })), "");
});
