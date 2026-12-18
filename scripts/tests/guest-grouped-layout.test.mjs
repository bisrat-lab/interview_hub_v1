/**
 * Guest grouped layout (docs/GUEST_QUESTION_UX_REDESIGN_REPORT.md).
 *
 * Proves the layout is presentation only: the pilot gate is route + sign-in
 * based with a global kill switch; grouping is a stable partition of the
 * already-redacted list (nothing duplicated, dropped, renumbered, or
 * unlocked); the compact locked list and CTA render only titles/metadata and
 * safe auth links; and QuestionCard's default markup is unchanged.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { isGuestGroupedLayoutEnabled } from "../../lib/access/guestQuestionLayout.ts";
import { isGuestReadable, numberQuestions, partitionGuestQuestions } from "../../lib/interview/guestGrouping.ts";
import { selectGuestQuickAnswerPreviews } from "../../lib/access/quickAnswerPreview.ts";
import { redactQuestionsForViewer } from "../../lib/interview/redaction.ts";
import { selectGuestPublicQuestionIds, sortQuestionsBeginnerFirst } from "../../lib/data/questionQuery.ts";
import { matchesQuestionFilters } from "../../lib/interview/taxonomy.ts";
import LockedQuestionList from "../../components/question/LockedQuestionList.tsx";
import GuestRegistrationCTA from "../../components/question/GuestRegistrationCTA.tsx";
import QuestionCard from "../../components/question/QuestionCard.tsx";
import { reactCategory } from "./fixtures/pilotCategories.mjs";
import { typescriptCategory } from "./fixtures/phase2c1Categories.mjs";
import { enhancedQuestion } from "./fixtures/questions.mjs";

const h = React.createElement;
const NO_ENV = {};
const PROTECTED = ["detailedExplanation", "codeExample", "codeExplanation", "realWorldExample", "commonMistakes",
  "followUpQuestions", "references", "description", "tags", "contentVersion", "reviewStatus"];

/** Exactly what /interview/language-specific/<lang>/<level> builds for a guest. */
function guestLevelPage(data, dbCategory, level, { env = NO_ENV, signedIn = false } = {}) {
  const publicIds = selectGuestPublicQuestionIds(data, "interview");
  const previews = selectGuestQuickAnswerPreviews(data, "interview", dbCategory, { fullyPublicIds: publicIds, env });
  const page = sortQuestionsBeginnerFirst(data, "interview", "likes").filter((q) =>
    matchesQuestionFilters(q, { level, type: "", search: "" })
  );
  return { page, publicIds, previews, list: redactQuestionsForViewer(page, signedIn, publicIds, previews) };
}

function group(list, filters = { level: "", type: "", search: "" }) {
  return partitionGuestQuestions(numberQuestions(list).filter(({ question }) => matchesQuestionFilters(question, filters)));
}

// --- Gate -----------------------------------------------------------------

test("gate: every level page (language + role); hubs' type filters excluded", () => {
  // Rule-based since the global rollout (docs/GLOBAL_GUEST_QUESTION_ACCESS_PLAN.md);
  // the full matrix is covered in global-guest-access.test.mjs.
  assert.equal(isGuestGroupedLayoutEnabled({ model: "interview", categorySlug: "typescript", filter: "medium" }, NO_ENV), true);
  for (const [categorySlug, filter] of [["typescript", "easy"], ["javascript", "medium"], ["python", "hard"],
    ["node", "medium"], ["next", "medium"], ["react", "medium"]]) {
    assert.equal(isGuestGroupedLayoutEnabled({ model: "interview", categorySlug, filter }, NO_ENV), true, `${categorySlug}/${filter}`);
  }
  for (const filter of ["technical", "behavioral"]) {
    assert.equal(isGuestGroupedLayoutEnabled({ model: "interview", categorySlug: "typescript", filter }, NO_ENV), false, filter);
  }
  // Levels are per model: "medium" is not a role level.
  assert.equal(isGuestGroupedLayoutEnabled({ model: "profession", categorySlug: "typescript", filter: "medium" }, NO_ENV), false);
});

test("gate: GUEST_GROUPED_LAYOUT=off disables it everywhere", () => {
  for (const value of ["off", "OFF", "false", "0", "disabled"]) {
    assert.equal(
      isGuestGroupedLayoutEnabled({ model: "interview", categorySlug: "typescript", filter: "medium" }, { GUEST_GROUPED_LAYOUT: value }),
      false
    );
  }
  assert.equal(
    isGuestGroupedLayoutEnabled({ model: "interview", categorySlug: "typescript", filter: "medium" }, { GUEST_GROUPED_LAYOUT: "on" }),
    true
  );
});

// --- Grouping on real TypeScript data -------------------------------------

test("TypeScript Medium: 8 readable previews first, every other question locked, nothing lost", () => {
  const { page, list, previews } = guestLevelPage(typescriptCategory, "TypeScript", "medium");
  const { readable, locked } = group(list);

  assert.equal(readable.length, 8);
  assert.ok(readable.every(({ question }) => question.quickAnswerPreview === true && previews.has(question._id)));
  assert.ok(locked.length > 0);
  assert.ok(locked.every(({ question }) => question.isLocked === true && !question.quickAnswerPreview));

  // Complete and duplicate-free: same IDs as the page, each once.
  const ids = [...readable, ...locked].map(({ question }) => String(question._id));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), page.map((q) => String(q._id)).sort());
});

test("grouping keeps original positions and relative order (no renumbering)", () => {
  const { list } = guestLevelPage(typescriptCategory, "TypeScript", "medium");
  const { readable, locked } = group(list);
  for (const section of [readable, locked]) {
    for (const { question, position } of section) assert.equal(list[position - 1], question);
    const positions = section.map((e) => e.position);
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  }
});

test("filtering then grouping keeps the original numbers", () => {
  const { list } = guestLevelPage(typescriptCategory, "TypeScript", "medium");
  const search = String(list[list.length - 1].question).split(/\s+/).find((w) => w.length > 6) ?? "type";
  const { readable, locked } = group(list, { level: "", type: "", search });
  for (const { question, position } of [...readable, ...locked]) assert.equal(list[position - 1], question);
});

test("grouping does not change access: data is byte-identical with or without the layout", () => {
  // The grouped layout receives the same redacted list; it only re-orders references.
  const { list } = guestLevelPage(typescriptCategory, "TypeScript", "medium");
  const before = JSON.stringify(list);
  group(list);
  assert.equal(JSON.stringify(list), before);
  for (const q of list) {
    if (q.isLocked) for (const key of PROTECTED) assert.ok(!(key in q), `${q._id} leaks ${key}`);
    if (q.isLocked && !q.quickAnswerPreview) assert.ok(!("quickAnswer" in q), `${q._id} leaks quickAnswer`);
  }
});

test("Easy page: the 8 fully-free questions are the readable group, with all sections", () => {
  const { list, publicIds } = guestLevelPage(typescriptCategory, "TypeScript", "easy");
  const { readable } = group(list);
  const freeOnPage = list.filter((q) => publicIds.includes(String(q._id)));
  assert.equal(freeOnPage.length, 8);
  assert.deepEqual(readable.filter(({ question }) => !question.isLocked).map(({ question }) => question), freeOnPage);
  assert.ok(freeOnPage.every((q) => !q.isLocked && typeof q.quickAnswer === "string"));
});

test("zero-preview scope (React Medium): nothing readable, everything locked", () => {
  const { list } = guestLevelPage(reactCategory, "React", "medium");
  const { readable, locked } = group(list);
  assert.equal(readable.length, 0);
  assert.equal(locked.length, list.length);
});

test("fingerprint mismatch: an edited quick answer drops into the locked list", () => {
  const edited = typescriptCategory.map((q) =>
    String(q._id) === "6afb56d3c22a4ae56efca37a" ? { ...q, quickAnswer: `${q.quickAnswer} Edited.` } : q
  );
  const { list } = guestLevelPage(edited, "TypeScript", "medium");
  const { readable, locked } = group(list);
  assert.equal(readable.length, 7);
  assert.ok(locked.some(({ question }) => question._id === "6afb56d3c22a4ae56efca37a"));
});

test("rollbacks: global and per-scope preview switches empty the readable group", () => {
  for (const env of [{ QUICK_ANSWER_PREVIEW_PILOT: "off" }, { QUICK_ANSWER_PREVIEW_DISABLED_SCOPES: "interview:typescript:medium" }]) {
    const { list } = guestLevelPage(typescriptCategory, "TypeScript", "medium", { env });
    assert.equal(group(list).readable.length, 0, JSON.stringify(env));
  }
});

test("signed-in viewers: every question is readable (layout is never used, but grouping would be a no-op)", () => {
  const { page, list } = guestLevelPage(typescriptCategory, "TypeScript", "medium", { signedIn: true });
  assert.equal(list, page);
  assert.ok(list.every(isGuestReadable));
});

// --- Components -----------------------------------------------------------

test("LockedQuestionList renders real titles, Q-numbers and a lock, and no answer text", () => {
  const { list } = guestLevelPage(typescriptCategory, "TypeScript", "medium");
  const { locked } = group(list);
  const html = renderToStaticMarkup(h(LockedQuestionList, { items: locked }));
  for (const { question, position } of locked) {
    const escaped = question.question.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
    assert.ok(html.includes(escaped), `missing title: ${question.question}`);
    assert.ok(html.includes(`Q${String(position).padStart(2, "0")}`));
  }
  assert.equal((html.match(/<li\b/g) || []).length, locked.length);
  assert.ok(!/<article\b/.test(html) && !/blur/.test(html), "no blurred cards");
  // No answer text from the source documents.
  for (const { question } of locked) {
    const source = typescriptCategory.find((q) => String(q._id) === question._id);
    if (source?.quickAnswer) assert.ok(!html.includes(source.quickAnswer.slice(0, 40)));
  }
});

test("GuestRegistrationCTA: server markup uses plain auth URLs", () => {
  const html = renderToStaticMarkup(h(GuestRegistrationCTA, { lockedCount: 47 }));
  assert.match(html, /Unlock the remaining 47 answers for free/);
  assert.match(html, /href="\/sign-up"/);
  assert.match(html, /href="\/sign-in"/);
  assert.match(html, /<h2\b/);
});

test("QuestionCard: default title stays h2; titleAs=h3 steps section headings to h4", () => {
  const props = { question: enhancedQuestion, index: 11, isExpanded: true, onToggle() {}, likes: 0, hasLiked: false, onLike() {} };
  const plain = renderToStaticMarkup(h(QuestionCard, props));
  assert.match(plain, /<h2 id=/);
  assert.ok(!/<h4\b/.test(plain));
  assert.match(plain, />Q12</);

  const nested = renderToStaticMarkup(h(QuestionCard, { ...props, titleAs: "h3" }));
  assert.ok(!/<h2\b/.test(nested));
  assert.match(nested, /<h3 id=/);
  assert.match(nested, /<h4\b[^>]*>.*Quick interview answer/);
});
