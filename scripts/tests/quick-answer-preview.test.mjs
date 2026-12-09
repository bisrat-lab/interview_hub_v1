/**
 * SEO Phase 2A — hybrid Quick-Answer pilot (React Medium + Next.js Medium).
 *
 * Proves: the reviewed selection (8 for Next.js Medium, 0 for React Medium),
 * stable IDs, one canonical set across routes, existing free questions stay
 * fully public, everything else stays locked, protected fields never reach
 * guests (props/RSC payload, HTML, JSON-LD), signed-in users keep full access,
 * no user-agent input exists, other categories are untouched, and rollback.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE,
  QUICK_ANSWER_PREVIEW_PILOT,
  fingerprintQuickAnswer,
  getPilotCandidateIds,
  isQuickAnswerPreviewPilotEnabled,
  selectGuestQuickAnswerPreviews,
} from "../../lib/access/quickAnswerPreview.ts";
import {
  getGuestInitialVisibleCount,
  getPublicQuestions,
  redactQuestionsForViewer,
} from "../../lib/interview/redaction.ts";
import {
  selectGuestPublicQuestionIds,
  sortQuestionsBeginnerFirst,
} from "../../lib/data/questionQuery.ts";
import { GUEST_INITIAL_VISIBLE_COUNT } from "../../lib/access/freeTier.ts";
import { generateFAQSchema } from "../../lib/seo/structured-data.ts";
import { matchesQuestionFilters, taxonomyKey } from "../../lib/interview/taxonomy.ts";
import QuestionCard from "../../components/question/QuestionCard.tsx";
import { reactCategory, nextCategory } from "./fixtures/pilotCategories.mjs";

const h = React.createElement;

const NEXT_SCOPE = QUICK_ANSWER_PREVIEW_PILOT.scopes.find((s) => s.dbCategory === "Next.js");
const REACT_SCOPE = QUICK_ANSWER_PREVIEW_PILOT.scopes.find((s) => s.dbCategory === "React");
const NEXT_APPROVED = NEXT_SCOPE.approved.map((a) => a.id);

const PREVIEW_KEYS = ["_id", "question", "category", "level", "type", "likes", "quickAnswer", "answer", "quickAnswerPreview", "isLocked"];
const PROTECTED_KEYS = ["detailedExplanation", "codeExample", "codeExplanation", "realWorldExample",
  "commonMistakes", "followUpQuestions", "references", "description", "codeLanguage", "tags"];

const isMedium = (q) => taxonomyKey(q.level) === "medium";
const clone = (list) => list.map((q) => ({ ...q }));

/** What production computes for a category (enabled pilot, real config). */
function guestAccess(category, dbCategory, opts = {}) {
  const publicIds = selectGuestPublicQuestionIds(category, "interview");
  const previews = selectGuestQuickAnswerPreviews(category, "interview", dbCategory, { fullyPublicIds: publicIds, enabled: true, ...opts });
  return { publicIds, previews };
}

/** Every answer-bearing route of a category, as each page builds its list. */
function routes(category) {
  const all = sortQuestionsBeginnerFirst(category, "interview");
  const pages = { main: all };
  for (const level of ["easy", "medium", "hard"]) pages[level] = all.filter((q) => matchesQuestionFilters(q, { level, type: "", search: "" }));
  for (const type of new Set(category.map((q) => taxonomyKey(q.type)))) {
    pages[`type:${type}`] = all.filter((q) => taxonomyKey(q.type) === type);
  }
  return pages;
}

// --- Selection ---------------------------------------------------------------

test("config: Next.js Medium plus the approved Phase 2C-1 Medium scopes serve previews, max 8 each", () => {
  const serving = QUICK_ANSWER_PREVIEW_PILOT.scopes.filter((s) => s.enabled && s.approved.length > 0).map((s) => s.path);
  assert.deepEqual(serving, [
    "/interview/language-specific/next/medium",
    "/interview/language-specific/javascript/medium",
    "/interview/language-specific/typescript/medium",
    "/interview/language-specific/python/medium",
    "/interview/language-specific/node/medium",
  ]);
  assert.deepEqual(
    QUICK_ANSWER_PREVIEW_PILOT.scopes.filter((s) => s.enabled).map((s) => s.path).sort(),
    [
      "/interview/language-specific/javascript/medium",
      "/interview/language-specific/next/medium",
      "/interview/language-specific/node/medium",
      "/interview/language-specific/python/medium",
      "/interview/language-specific/react/medium",
      "/interview/language-specific/typescript/medium",
    ]
  );
  for (const scope of QUICK_ANSWER_PREVIEW_PILOT.scopes) {
    assert.equal(scope.model, "interview");
    assert.equal(scope.level, "medium");
    assert.ok(scope.approved.length <= QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE);
    assert.equal(new Set(scope.approved.map((a) => a.id)).size, scope.approved.length, "duplicate IDs");
    for (const a of scope.approved) {
      assert.match(a.id, /^[0-9a-f]{24}$/);
      assert.match(a.quickAnswerSha256, /^[0-9a-f]{64}$/);
    }
  }
});

test("Next.js Medium: exactly the 8 reviewed quick answers are selected, in allowlist order", () => {
  const { previews } = guestAccess(nextCategory, "Next.js");
  assert.equal(previews.size, 8);
  assert.deepEqual([...previews.keys()], NEXT_APPROVED);
  for (const [id, text] of previews) {
    const source = nextCategory.find((q) => q._id === id);
    assert.ok(isMedium(source));
    assert.equal(text, source.quickAnswer.trim());
    assert.equal(fingerprintQuickAnswer(text), NEXT_SCOPE.approved.find((a) => a.id === id).quickAnswerSha256);
  }
});

test("Next.js Medium: the 8 reviewed topics are distinct", () => {
  assert.equal(new Set(NEXT_SCOPE.approved.map((a) => a.topic)).size, 8);
});

test("React Medium: no question qualifies (all legacy, no quickAnswer), so none is previewed", () => {
  assert.equal(REACT_SCOPE.approved.length, 0);
  assert.equal(reactCategory.filter(isMedium).some((q) => q.quickAnswer), false);
  assert.equal(guestAccess(reactCategory, "React").previews.size, 0);
});

test("legacy answers can never become a quick answer, even if allowlisted", () => {
  const legacy = reactCategory.filter(isMedium).slice(0, 3);
  const pilot = {
    enabled: true,
    reviewedOn: "test",
    scopes: [{ ...REACT_SCOPE, approved: legacy.map((q) => ({ id: q._id, quickAnswerSha256: fingerprintQuickAnswer(q.answer), topic: "x" })) }],
  };
  const previews = selectGuestQuickAnswerPreviews(reactCategory, "interview", "React", { pilot, enabled: true });
  assert.equal(previews.size, 0);
  const guest = redactQuestionsForViewer(legacy, false, [], previews);
  assert.ok(guest.every((q) => q.isLocked && !q.quickAnswer && q.answer === ""));
});

test("selection is stable: input order, likes and duplicates of unrelated data do not change it", () => {
  const base = [...guestAccess(nextCategory, "Next.js").previews];
  const reversed = clone(nextCategory).reverse();
  const shuffled = clone(nextCategory).sort((a, b) => (a.question < b.question ? 1 : -1));
  const liked = clone(nextCategory).map((q, i) => ({ ...q, likes: (i * 37) % 11 }));
  for (const variant of [reversed, shuffled, liked]) {
    assert.deepEqual([...guestAccess(variant, "Next.js").previews], base);
  }
  // Adding new medium questions (not reviewed) changes nothing.
  const extra = [...clone(nextCategory), { _id: "ffffffffffffffffffffffff", question: "New", level: "medium", type: "Scenario", quickAnswer: "Unreviewed." }];
  assert.deepEqual([...guestAccess(extra, "Next.js").previews], base);
});

test("edited, empty or missing quick answers are not exposed", () => {
  const [first, second, third, fourth] = NEXT_APPROVED;
  const mutated = clone(nextCategory).map((q) => {
    if (q._id === first) return { ...q, quickAnswer: q.quickAnswer + " Edited after review." };
    if (q._id === second) return { ...q, quickAnswer: "   " };
    if (q._id === third) {
      const rest = { ...q };
      delete rest.quickAnswer;
      return rest;
    }
    if (q._id === fourth) return { ...q, level: "hard" }; // moved out of the reviewed scope
    return q;
  });
  const { previews } = guestAccess(mutated, "Next.js");
  assert.deepEqual([...previews.keys()], NEXT_APPROVED.slice(4));
  // Whitespace-only reflow of the reviewed text still matches.
  const reflowed = clone(nextCategory).map((q) => (q._id === first ? { ...q, quickAnswer: `\n${q.quickAnswer.replace(/ /g, "  ")}\n` } : q));
  assert.ok(guestAccess(reflowed, "Next.js").previews.has(first));
});

test("unreviewed draft quick answers (not on the allowlist) stay locked", () => {
  const { publicIds, previews } = guestAccess(nextCategory, "Next.js");
  const medium = sortQuestionsBeginnerFirst(nextCategory, "interview").filter(isMedium);
  const guest = redactQuestionsForViewer(medium, false, publicIds, previews);
  const others = guest.filter((q) => !NEXT_APPROVED.includes(q._id));
  assert.equal(others.length, 12);
  for (const q of others) {
    assert.equal(q.isLocked, true);
    assert.equal(q.quickAnswerPreview, undefined);
    assert.equal("quickAnswer" in q, false);
  }
});

test("never more than 8 per scope", () => {
  const medium = nextCategory.filter(isMedium);
  const pilot = {
    enabled: true,
    reviewedOn: "test",
    scopes: [{ ...NEXT_SCOPE, approved: medium.map((q) => ({ id: q._id, quickAnswerSha256: fingerprintQuickAnswer(q.quickAnswer), topic: q._id })) }],
  };
  assert.equal(selectGuestQuickAnswerPreviews(nextCategory, "interview", "Next.js", { pilot, enabled: true }).size, 8);
});

// --- Access across routes -----------------------------------------------------

test("existing fully free questions stay fully public (same object, every field)", () => {
  for (const [category, db] of [[nextCategory, "Next.js"], [reactCategory, "React"]]) {
    const { publicIds, previews } = guestAccess(category, db);
    assert.equal(publicIds.length, 8);
    const before = selectGuestPublicQuestionIds(category, "interview");
    assert.deepEqual(publicIds, before);
    const list = sortQuestionsBeginnerFirst(category, "interview");
    const guest = redactQuestionsForViewer(list, false, publicIds, previews);
    for (const id of publicIds) {
      const i = list.findIndex((q) => q._id === id);
      assert.equal(guest[i], list[i], "free question must pass through untouched");
    }
  }
});

test("a fully public question is never downgraded to a preview, even if allowlisted", () => {
  const freeId = selectGuestPublicQuestionIds(nextCategory, "interview")[0];
  const free = nextCategory.find((q) => q._id === freeId);
  const pilot = {
    enabled: true,
    reviewedOn: "test",
    scopes: [{ ...NEXT_SCOPE, level: free.level, approved: [{ id: freeId, quickAnswerSha256: fingerprintQuickAnswer(free.quickAnswer), topic: "x" }] }],
  };
  const publicIds = selectGuestPublicQuestionIds(nextCategory, "interview");
  const previews = selectGuestQuickAnswerPreviews(nextCategory, "interview", "Next.js", { pilot, enabled: true, fullyPublicIds: publicIds });
  assert.equal(previews.size, 0);
});

test("each question has the same guest permission on every route of its category", () => {
  for (const [category, db] of [[nextCategory, "Next.js"], [reactCategory, "React"]]) {
    const { publicIds, previews } = guestAccess(category, db);
    const permission = new Map();
    for (const [route, list] of Object.entries(routes(category))) {
      for (const q of redactQuestionsForViewer(list, false, publicIds, previews)) {
        const p = q.quickAnswerPreview ? "preview" : q.isLocked ? "locked" : "full";
        const seen = permission.get(q._id);
        assert.ok(!seen || seen.p === p, `${db} ${q._id}: ${seen?.p} on ${seen?.route} vs ${p} on ${route}`);
        permission.set(q._id, { p, route });
      }
    }
    const previewed = [...permission].filter(([, v]) => v.p === "preview").map(([id]) => id).sort();
    assert.deepEqual(previewed, [...previews.keys()].sort());
  }
});

test("type-filter pages never select their own set of eight", () => {
  const { publicIds, previews } = guestAccess(nextCategory, "Next.js");
  for (const [route, list] of Object.entries(routes(nextCategory))) {
    if (!route.startsWith("type:")) continue;
    const shown = redactQuestionsForViewer(list, false, publicIds, previews).filter((q) => q.quickAnswerPreview).map((q) => q._id);
    assert.deepEqual(shown, list.map((q) => q._id).filter((id) => previews.has(id)), route);
  }
});

// --- Field-level protection -----------------------------------------------------

test("preview objects carry exactly title/metadata + quickAnswer; protected fields are absent", () => {
  const { publicIds, previews } = guestAccess(nextCategory, "Next.js");
  const guest = redactQuestionsForViewer(sortQuestionsBeginnerFirst(nextCategory, "interview"), false, publicIds, previews);
  const shown = guest.filter((q) => q.quickAnswerPreview);
  assert.equal(shown.length, 8);
  for (const q of shown) {
    assert.deepEqual(Object.keys(q), PREVIEW_KEYS);
    assert.equal(q.answer, "");
    assert.equal(q.isLocked, true);
    for (const key of PROTECTED_KEYS) assert.equal(key in q, false, key);
  }
});

test("guest payload (RSC props) contains no protected content outside the fully free questions", () => {
  for (const [category, db] of [[nextCategory, "Next.js"], [reactCategory, "React"]]) {
    const { publicIds, previews } = guestAccess(category, db);
    for (const [route, list] of Object.entries(routes(category))) {
      const guest = redactQuestionsForViewer(list, false, publicIds, previews);
      const payload = JSON.stringify(guest.filter((q) => !publicIds.includes(q._id)));
      assert.doesNotMatch(payload, /SECRET-/, `${db} ${route}`);
      // Non-selected quick answers never appear either.
      for (const q of list) {
        if (!publicIds.includes(q._id) && !previews.has(q._id) && q.quickAnswer) {
          assert.ok(!payload.includes(q.quickAnswer), `${db} ${route}: leaked ${q._id}`);
        }
      }
    }
  }
});

test("signed-in users receive the full, unmodified list on every route", () => {
  const { publicIds, previews } = guestAccess(nextCategory, "Next.js");
  for (const list of Object.values(routes(nextCategory))) {
    assert.equal(redactQuestionsForViewer(list, true, publicIds, previews), list);
  }
});

test("no user-agent input: access code has no crawler/user-agent branch", () => {
  assert.equal(redactQuestionsForViewer.length, 3); // (questions, isSignedIn, publicIds, previews = default)
  for (const file of [
    "lib/interview/redaction.ts",
    "lib/access/quickAnswerPreview.ts",
    "lib/data/cachedFetchers.ts",
    "app/(root)/interview/language-specific/[category]/page.tsx",
    "app/(root)/interview/language-specific/[category]/[filter]/page.tsx",
  ]) {
    const src = readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /user-?agent|googlebot|bingbot|isbot|headers\(\)/i, file);
  }
});

// --- JSON-LD / HTML ----------------------------------------------------------------

test("JSON-LD: FAQ markup never includes preview quick answers or protected content", () => {
  const { publicIds, previews } = guestAccess(nextCategory, "Next.js");
  const pages = routes(nextCategory);
  // The pilot page has no fully free questions, so it emits no FAQPage at all.
  assert.equal(generateFAQSchema(getPublicQuestions(pages.medium, publicIds)).mainEntity.length, 0);
  for (const list of Object.values(pages)) {
    const json = JSON.stringify(generateFAQSchema(getPublicQuestions(list, publicIds)));
    for (const text of previews.values()) assert.ok(!json.includes(text));
    for (const q of list) {
      if (!publicIds.includes(q._id)) assert.ok(!json.includes(q._id) && !json.includes(`SECRET-ANSWER-${q._id}`));
    }
  }
});

test("HTML: a preview card shows the quick answer + account note, and nothing protected", () => {
  const { publicIds, previews } = guestAccess(nextCategory, "Next.js");
  const preview = redactQuestionsForViewer(nextCategory, false, publicIds, previews).find((q) => q.quickAnswerPreview);
  for (const isExpanded of [false, true]) {
    const html = renderToStaticMarkup(
      h(QuestionCard, { question: preview, index: 0, isExpanded, onToggle() {}, likes: 0, hasLiked: false, onLike() {}, quickAnswerPreview: true })
    );
    // Present in server HTML even while collapsed (hidden panel), for crawlers and no-JS.
    assert.ok(html.includes(preview.question));
    assert.match(html, /Quick interview answer/);
    assert.ok(html.includes(previews.get(preview._id).split(" ").slice(0, 6).join(" ")));
    assert.match(html, /Full explanation available with a free account/);
    assert.match(html, /<a[^>]*href="\/sign-up"[^>]*>Sign up free<\/a>/);
    assert.match(html, /<a[^>]*href="\/sign-in"[^>]*>Sign in<\/a>/);
    assert.match(html, isExpanded ? /Hide quick answer/ : /Show quick answer/);
    assert.doesNotMatch(html, /SECRET-|Learn more|Detailed explanation|Premium/);
  }
});

test("HTML: full cards for free questions are unchanged (no preview note)", () => {
  const free = nextCategory.find((q) => q._id === selectGuestPublicQuestionIds(nextCategory, "interview")[0]);
  const html = renderToStaticMarkup(
    h(QuestionCard, { question: free, index: 0, isExpanded: true, onToggle() {}, likes: 0, hasLiked: false, onLike() {} })
  );
  assert.doesNotMatch(html, /Full explanation available with a free account/);
  assert.match(html, /Show less|Learn more/);
});

test("all previews on the pilot page are inside the guest's server-rendered window", () => {
  const { previews } = guestAccess(nextCategory, "Next.js");
  const medium = routes(nextCategory).medium;
  const window = getGuestInitialVisibleCount(medium, previews);
  const lastPreview = Math.max(...medium.map((q, i) => (previews.has(q._id) ? i : -1)));
  assert.ok(window > lastPreview);
  assert.ok(window >= GUEST_INITIAL_VISIBLE_COUNT);
  // No previews -> the usual window.
  assert.equal(getGuestInitialVisibleCount(routes(reactCategory).medium, new Map()), GUEST_INITIAL_VISIBLE_COUNT);
});

// --- Scope + rollback -------------------------------------------------------------

test("other categories and the profession model are untouched (no previews, no extra DB read)", () => {
  for (const db of ["HTML", "CSS", "Git", "Java", "SQL", "React"]) {
    assert.deepEqual(getPilotCandidateIds("interview", db, QUICK_ANSWER_PREVIEW_PILOT, true, {}), [], db);
  }
  // Phase 2C-1 categories read only their approved IDs (never pending ones).
  for (const db of ["JavaScript", "TypeScript", "Node", "Python"]) {
    const scope = QUICK_ANSWER_PREVIEW_PILOT.scopes.find((s) => s.dbCategory.toLowerCase() === db.toLowerCase());
    assert.deepEqual(getPilotCandidateIds("interview", db, QUICK_ANSWER_PREVIEW_PILOT, true, {}), scope.approved.map((a) => a.id), db);
  }
  assert.deepEqual(getPilotCandidateIds("profession", "Next.js", QUICK_ANSWER_PREVIEW_PILOT, true), []);
  assert.equal(selectGuestQuickAnswerPreviews(nextCategory, "profession", "Next.js", { enabled: true }).size, 0);
  // Same data under a different category name: nothing.
  assert.equal(selectGuestQuickAnswerPreviews(nextCategory, "interview", "JavaScript", { enabled: true }).size, 0);
  // Without previews the redaction output is exactly the pre-pilot output.
  const publicIds = selectGuestPublicQuestionIds(nextCategory, "interview");
  const list = sortQuestionsBeginnerFirst(nextCategory, "interview");
  assert.deepEqual(redactQuestionsForViewer(list, false, publicIds, new Map()), redactQuestionsForViewer(list, false, publicIds));
});

test("rollback: disabling the pilot (code flag or env) restores pre-pilot guest output", () => {
  const publicIds = selectGuestPublicQuestionIds(nextCategory, "interview");
  const list = sortQuestionsBeginnerFirst(nextCategory, "interview");
  const prePilot = redactQuestionsForViewer(list, false, publicIds);
  const off = { ...QUICK_ANSWER_PREVIEW_PILOT, enabled: false };
  assert.equal(isQuickAnswerPreviewPilotEnabled(off, {}), false);
  for (const value of ["off", "OFF", "false", "0", "disabled"]) {
    assert.equal(isQuickAnswerPreviewPilotEnabled(QUICK_ANSWER_PREVIEW_PILOT, { QUICK_ANSWER_PREVIEW_PILOT: value }), false);
  }
  assert.equal(isQuickAnswerPreviewPilotEnabled(QUICK_ANSWER_PREVIEW_PILOT, {}), true);
  for (const opts of [{ pilot: off }, { enabled: false }]) {
    const previews = selectGuestQuickAnswerPreviews(nextCategory, "interview", "Next.js", { fullyPublicIds: publicIds, ...opts });
    assert.equal(previews.size, 0);
    assert.deepEqual(redactQuestionsForViewer(list, false, publicIds, previews), prePilot);
    const pilot = opts.pilot ?? QUICK_ANSWER_PREVIEW_PILOT;
    const enabled = opts.enabled ?? isQuickAnswerPreviewPilotEnabled(pilot, {});
    assert.equal(getPilotCandidateIds("interview", "Next.js", pilot, enabled).length, 0);
  }
});
