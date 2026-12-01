/**
 * Regression tests for beginner-first question ordering (Easy → Medium → Hard,
 * Junior → Mid → Senior) and its interaction with guest redaction, FAQ
 * structured data, client-side search/type filtering, Load More and numbering.
 *
 * The list component (BaseInterviewList) renders the server order unchanged:
 * it filters with matchesQuestionFilters, slices for Load More, and numbers
 * cards by position. Those steps are exercised here directly.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  BEGINNER_FIRST_LEVELS,
  buildQuestionFilter,
  levelRank,
  selectGuestPublicQuestionIds,
  sortQuestionsBeginnerFirst,
} from "../../lib/data/questionQuery.ts";
import { getPublicQuestions, redactQuestionsForViewer } from "../../lib/interview/redaction.ts";
import { matchesQuestionFilters } from "../../lib/interview/taxonomy.ts";
import { generateFAQSchema } from "../../lib/seo/structured-data.ts";
import { GUEST_FREE_QUESTION_COUNT, GUEST_INITIAL_VISIBLE_COUNT } from "../../lib/access/freeTier.ts";
import QuestionCard from "../../components/question/QuestionCard.tsx";

const h = React.createElement;

/** 24-hex ObjectId-shaped ids in creation order: oid(1) < oid(2) < ... */
const oid = (n) => n.toString(16).padStart(24, "0");

function q(n, level, extra = {}) {
  return {
    _id: oid(n),
    question: `Question ${n} (${level})`,
    answer: `Secret answer ${n}`,
    quickAnswer: `Quick answer ${n}`,
    category: "Javascript",
    level,
    type: "technical",
    likes: 0,
    ...extra,
  };
}

const levels = (list) => list.map((x) => x.level);
const ids = (list) => list.map((x) => x._id);

/** Mirrors BaseInterviewList: filter, then slice to the visible count. */
function visible(list, filters, count) {
  const filtered = list.filter((x) => matchesQuestionFilters(x, { level: "", type: "", search: "", ...filters }));
  return { filtered, shown: filtered.slice(0, count) };
}

// --- Ordering -------------------------------------------------------------

test("order: language questions are Easy → Medium → Hard", () => {
  const input = [q(1, "hard"), q(2, "medium"), q(3, "easy"), q(4, "hard"), q(5, "easy"), q(6, "medium")];
  const sorted = sortQuestionsBeginnerFirst(input, "interview");
  assert.deepEqual(levels(sorted), ["easy", "easy", "medium", "medium", "hard", "hard"]);
});

test("order: role questions are Junior → Mid → Senior", () => {
  const input = [q(1, "senior"), q(2, "mid"), q(3, "junior"), q(4, "senior"), q(5, "junior"), q(6, "mid")];
  const sorted = sortQuestionsBeginnerFirst(input, "profession");
  assert.deepEqual(levels(sorted), ["junior", "junior", "mid", "mid", "senior", "senior"]);
});

test("order: level enums match the URL-scoped level filters", () => {
  assert.deepEqual(BEGINNER_FIRST_LEVELS.interview, ["easy", "medium", "hard"]);
  assert.deepEqual(BEGINNER_FIRST_LEVELS.profession, ["junior", "mid", "senior"]);
});

test("order: capitalized legacy variants rank like canonical values; unknown levels go last", () => {
  assert.equal(levelRank("interview", "Easy"), levelRank("interview", "easy"));
  assert.equal(levelRank("interview", " HARD "), levelRank("interview", "hard"));
  assert.equal(levelRank("profession", "Junior"), 0);
  assert.equal(levelRank("profession", "Mid"), 1);
  const sorted = sortQuestionsBeginnerFirst(
    [q(1, "expert"), q(2, "Hard"), q(3, undefined), q(4, "Easy"), q(5, "medium")],
    "interview"
  );
  assert.deepEqual(ids(sorted), [oid(4), oid(5), oid(2), oid(1), oid(3)]);
});

test("order: stable within a level by _id (creation order), independent of input order", () => {
  const a = [q(9, "easy"), q(3, "medium"), q(2, "easy"), q(7, "easy"), q(1, "medium")];
  const b = [...a].reverse();
  const expected = [oid(2), oid(7), oid(9), oid(1), oid(3)];
  assert.deepEqual(ids(sortQuestionsBeginnerFirst(a, "interview")), expected);
  assert.deepEqual(ids(sortQuestionsBeginnerFirst(b, "interview")), expected);
});

test("order: 'likes' mode is most-liked within a level, _id breaks like ties", () => {
  const input = [
    q(1, "medium", { likes: 900 }),
    q(2, "easy", { likes: 10 }),
    q(3, "easy", { likes: 543 }),
    q(4, "easy", { likes: 543 }),
    q(5, "easy"), // missing/zero likes sort last in the level
  ];
  const sorted = sortQuestionsBeginnerFirst([...input].reverse(), "interview", "likes");
  assert.deepEqual(ids(sorted), [oid(3), oid(4), oid(2), oid(5), oid(1)]);
});

test("order: input is not mutated and length is preserved", () => {
  const input = [q(2, "hard"), q(1, "easy")];
  const snapshot = ids(input);
  const sorted = sortQuestionsBeginnerFirst(input, "interview");
  assert.deepEqual(ids(input), snapshot);
  assert.notEqual(sorted, input);
  assert.equal(sorted.length, input.length);
});

test("order: does not filter out higher levels (all levels remain)", () => {
  const input = [q(1, "hard"), q(2, "medium"), q(3, "easy")];
  assert.equal(sortQuestionsBeginnerFirst(input, "interview").length, 3);
});

// --- URL-scoped pages -----------------------------------------------------

test("level page: Mongo filter keeps the requested level only; order is most-liked first", () => {
  const filter = buildQuestionFilter({ model: "interview", category: "Javascript", level: "easy" });
  assert.equal(filter.level.$regex.test("easy"), true);
  assert.equal(filter.level.$regex.test("Easy"), true);
  assert.equal(filter.level.$regex.test("medium"), false);
  // Within a single level, beginner-first reduces to the previous likes order.
  const page = [q(1, "easy", { likes: 5 }), q(2, "easy", { likes: 50 }), q(3, "easy", { likes: 20 })];
  assert.deepEqual(ids(sortQuestionsBeginnerFirst(page, "interview", "likes")), [oid(2), oid(3), oid(1)]);
});

test("type page: beginner-first applies within the requested type", () => {
  const filter = buildQuestionFilter({ model: "profession", category: "frontend", type: "behavioral" });
  assert.equal(filter.level, undefined, "type pages must not filter by level");
  const page = [
    q(1, "senior", { type: "behavioral", likes: 999 }),
    q(2, "mid", { type: "behavioral", likes: 500 }),
    q(3, "junior", { type: "behavioral", likes: 1 }),
  ];
  assert.deepEqual(levels(sortQuestionsBeginnerFirst(page, "profession", "likes")), ["junior", "mid", "senior"]);
});

// --- Guest access, redaction and structured data --------------------------

const mixed = () =>
  sortQuestionsBeginnerFirst(
    [
      q(1, "hard"), q(2, "medium"), q(3, "hard"), q(4, "easy"), q(5, "medium"),
      q(6, "easy"), q(7, "easy"), q(8, "hard"), q(9, "easy"), q(10, "medium"), q(11, "easy"), q(12, "easy"),
    ],
    "interview"
  );

/** The category-wide guest set for the `mixed()` category. */
const mixedIds = () => selectGuestPublicQuestionIds(mixed(), "interview");

/**
 * Mirrors a filter page: the category's questions narrowed server-side by
 * level/type and ordered beginner-first with most-liked first within a level
 * (getQuestionsByFilters, sortBy "beginnerFirst").
 */
function filterPage(category, { level, type } = {}) {
  const narrowed = category.filter(
    (x) => (!level || x.level === level) && (!type || x.type.toLowerCase() === type)
  );
  return sortQuestionsBeginnerFirst(narrowed, "interview", "likes");
}

const unlockedIds = (list) => list.filter((x) => !x.isLocked).map((x) => x._id);

test("guest: exactly eight public IDs per category, beginner-first", () => {
  assert.equal(GUEST_FREE_QUESTION_COUNT, 8);
  const sorted = mixed();
  const publicIds = mixedIds();
  assert.equal(publicIds.length, 8);
  // All six easy questions first, then the two oldest medium ones; no hard.
  assert.deepEqual(publicIds, [4, 6, 7, 9, 11, 12, 2, 5].map(oid));
  const guest = redactQuestionsForViewer(sorted, false, publicIds);
  const open = guest.filter((x) => !x.isLocked);
  assert.deepEqual(ids(open), ids(sorted.slice(0, 8)));
  assert.deepEqual(levels(open), ["easy", "easy", "easy", "easy", "easy", "easy", "medium", "medium"]);
});

test("guest: profession categories are Junior → Mid → Senior", () => {
  const role = [
    q(1, "senior"), q(2, "mid"), q(3, "junior"), q(4, "mid"), q(5, "junior"),
    q(6, "senior"), q(7, "mid"), q(8, "mid"), q(9, "junior"), q(10, "mid"),
  ];
  const publicIds = selectGuestPublicQuestionIds(role, "profession");
  assert.deepEqual(publicIds, [3, 5, 9, 2, 4, 7, 8, 10].map(oid));
});

test("guest: fewer than eight questions makes only those public", () => {
  const small = [q(3, "hard"), q(1, "easy"), q(2, "medium")];
  const publicIds = selectGuestPublicQuestionIds(small, "interview");
  assert.deepEqual(publicIds, [oid(1), oid(2), oid(3)]);
  const guest = redactQuestionsForViewer(sortQuestionsBeginnerFirst(small, "interview"), false, publicIds);
  assert.equal(guest.some((x) => x.isLocked), false);
  assert.deepEqual(selectGuestPublicQuestionIds([], "interview"), []);
});

test("guest: public selection is stable when likes change", () => {
  const before = mixedIds();
  const liked = mixed().map((x, i) => ({ ...x, likes: (i * 37) % 11 }));
  assert.deepEqual(selectGuestPublicQuestionIds(liked, "interview"), before);
  const reversed = [...mixed()].reverse().map((x) => ({ ...x, likes: 1000 - Number.parseInt(x._id, 16) }));
  assert.deepEqual(selectGuestPublicQuestionIds(reversed, "interview"), before);
});

test("guest: input order (natural order) does not change the public set", () => {
  const shuffled = [...mixed()].sort((a, b) => (a.question < b.question ? 1 : -1));
  assert.deepEqual(selectGuestPublicQuestionIds(shuffled, "interview"), mixedIds());
});

test("guest: easy questions beyond the eight stay locked (no automatic unlock)", () => {
  const many = Array.from({ length: 12 }, (_, i) => q(i + 1, "easy"));
  const publicIds = selectGuestPublicQuestionIds(many, "interview");
  const guest = redactQuestionsForViewer(many, false, publicIds);
  assert.equal(guest.filter((x) => x.isLocked).length, 4);
  assert.deepEqual(unlockedIds(guest), many.slice(0, 8).map((x) => x._id));
});

test("routes: main, level and type pages share one set of public IDs", () => {
  const category = mixed().map((x, i) => ({
    ...x,
    likes: [9, 0, 7, 1, 8, 3, 5, 2, 6, 4, 10, 0][i], // likes reorder the filter pages
    type: [3, 7, 10].includes(Number.parseInt(x._id, 16)) ? "behavioral" : "technical",
  }));
  const publicIds = selectGuestPublicQuestionIds(category, "interview");
  const publicSet = new Set(publicIds);

  const pages = {
    main: sortQuestionsBeginnerFirst(category, "interview"),
    easy: filterPage(category, { level: "easy" }),
    medium: filterPage(category, { level: "medium" }),
    hard: filterPage(category, { level: "hard" }),
    technical: filterPage(category, { type: "technical" }),
    behavioral: filterPage(category, { type: "behavioral" }),
  };
  const unlocked = Object.fromEntries(
    Object.entries(pages).map(([name, list]) => [name, unlockedIds(redactQuestionsForViewer(list, false, publicIds))])
  );

  // Every page unlocks exactly the public questions it contains, nothing else.
  for (const [name, list] of Object.entries(pages)) {
    const expected = list.filter((x) => publicSet.has(x._id)).map((x) => x._id);
    assert.deepEqual(unlocked[name], expected, name);
  }
  // Across all routes the guest can never reach more than the category's eight.
  const union = new Set(Object.values(unlocked).flat());
  assert.deepEqual([...union].sort(), [...publicIds].sort());
  assert.deepEqual(unlocked.main, publicIds);
  assert.equal(unlocked.hard.length, 0); // hard page has no public questions
  assert.deepEqual([...unlocked.medium].sort(), [oid(2), oid(5)]); // only 2 of 3 medium
  assert.equal(pages.medium.length, 3);
  assert.deepEqual(unlocked.behavioral, [oid(7), oid(10)].filter((id) => publicSet.has(id)));
});

test("routes: a filtered page does not make its own first eight public", () => {
  const category = Array.from({ length: 20 }, (_, i) => q(i + 1, i < 4 ? "easy" : "medium", { likes: i }));
  const publicIds = selectGuestPublicQuestionIds(category, "interview"); // 4 easy + 4 oldest medium
  const medium = filterPage(category, { level: "medium" }); // most-liked first: 20, 19, ...
  const guest = redactQuestionsForViewer(medium, false, publicIds);
  assert.equal(unlockedIds(guest).length, 4);
  assert.deepEqual(unlockedIds(guest), [8, 7, 6, 5].map(oid));
  assert.equal(guest.slice(0, 8).every((x) => x.isLocked), true); // its first eight stay locked
});

test("guest: locked entries keep titles but carry no answer content", () => {
  const guest = redactQuestionsForViewer(mixed(), false, mixedIds());
  const locked = guest.filter((x) => x.isLocked);
  assert.equal(locked.length, 4);
  for (const x of locked) {
    assert.ok(x.question);
    assert.equal(x.answer, "");
    assert.equal("quickAnswer" in x, false);
  }
  const payload = JSON.stringify(locked);
  for (const n of [1, 3, 8, 10]) {
    assert.equal(payload.includes(`Secret answer ${n}`), false);
    assert.equal(payload.includes(`Quick answer ${n}`), false);
  }
});

test("payload: a filtered guest page serializes no locked answers", () => {
  const category = mixed();
  const page = filterPage(category, { level: "medium" });
  const payload = JSON.stringify(redactQuestionsForViewer(page, false, mixedIds()));
  assert.ok(payload.includes(JSON.stringify("Secret answer 2")));
  assert.ok(payload.includes(JSON.stringify("Secret answer 5")));
  assert.equal(payload.includes(JSON.stringify("Secret answer 10")), false);
  assert.equal(payload.includes(JSON.stringify("Quick answer 10")), false);
});

test("FAQ: structured data contains exactly the guest-visible answers, in display order", () => {
  const sorted = mixed();
  const publicIds = mixedIds();
  const guest = redactQuestionsForViewer(sorted, false, publicIds);
  const faq = generateFAQSchema(getPublicQuestions(sorted, publicIds));
  const openTitles = guest.filter((x) => !x.isLocked).map((x) => x.question);
  assert.equal(faq.mainEntity.length, 8);
  assert.deepEqual(faq.mainEntity.map((e) => e.name), openTitles);
  const lockedAnswers = guest.filter((x) => x.isLocked).map((x) => sorted.find((s) => s._id === x._id).quickAnswer);
  const json = JSON.stringify(faq);
  // Match whole JSON strings: "Quick answer 1" is a prefix of public "Quick answer 11".
  for (const a of lockedAnswers) assert.equal(json.includes(JSON.stringify(a)), false, a);
});

test("FAQ: a filtered page only marks up the public questions it displays", () => {
  const publicIds = mixedIds();
  const medium = filterPage(mixed(), { level: "medium" });
  const faq = generateFAQSchema(getPublicQuestions(medium, publicIds));
  assert.deepEqual(faq.mainEntity.map((e) => e.name), [q(2, "medium"), q(5, "medium")].map((x) => x.question));
  const hard = filterPage(mixed(), { level: "hard" });
  assert.equal(generateFAQSchema(getPublicQuestions(hard, publicIds)).mainEntity.length, 0);
});

test("FAQ: public questions below the first rendered window are left out", () => {
  // 30 medium questions; the 4 oldest are public but most-liked order puts them last.
  const category = Array.from({ length: 30 }, (_, i) => q(i + 1, i < 4 ? "easy" : "medium", { likes: i }));
  const publicIds = selectGuestPublicQuestionIds(category, "interview");
  const medium = filterPage(category, { level: "medium" });
  assert.ok(medium.findIndex((x) => publicIds.includes(x._id)) >= GUEST_INITIAL_VISIBLE_COUNT);
  assert.equal(getPublicQuestions(medium, publicIds).length, 0);
});

test("signed-in: full list in the same beginner-first order, nothing locked", () => {
  const sorted = mixed();
  const user = redactQuestionsForViewer(sorted, true, mixedIds());
  assert.equal(user, sorted);
  assert.equal(user.some((x) => x.isLocked), false);
  assert.ok(user.some((x) => x.level === "hard" && x.answer));
  // Signed-in filter pages are unaffected by the guest set too.
  const hard = filterPage(sorted, { level: "hard" });
  assert.equal(redactQuestionsForViewer(hard, true, mixedIds()), hard);
});

// --- Client list behaviour over the server order ---------------------------

test("search: results keep beginner-first order and locks are unchanged", () => {
  const guest = redactQuestionsForViewer(mixed(), false, mixedIds());
  const { filtered } = visible(guest, { search: "question 1" }, 50); // 1, 10, 11, 12
  assert.deepEqual(levels(filtered), ["easy", "easy", "medium", "hard"]);
  // Searching never unlocks: Q10 (3rd medium) and Q1 (hard) stay locked even
  // though they are now among the first results.
  assert.equal(filtered.find((x) => x._id === oid(10)).isLocked, true);
  assert.equal(filtered.find((x) => x._id === oid(1)).isLocked, true);
  assert.equal(filtered.find((x) => x._id === oid(12)).isLocked, undefined);
  assert.equal(unlockedIds(filtered).length, 2);
});

test("load more: extending the visible window never unlocks extra answers", () => {
  const many = Array.from({ length: 40 }, (_, i) => q(i + 1, ["easy", "medium", "hard"][i % 3]));
  const sorted = sortQuestionsBeginnerFirst(many, "interview");
  const guest = redactQuestionsForViewer(sorted, false, selectGuestPublicQuestionIds(many, "interview"));
  for (const count of [GUEST_INITIAL_VISIBLE_COUNT, 16, 21, 40]) {
    assert.equal(unlockedIds(visible(guest, {}, count).shown).length, 8, `window ${count}`);
  }
});

test("type filter: client-side type filter keeps beginner-first order", () => {
  const list = sortQuestionsBeginnerFirst(
    [q(1, "hard", { type: "Behavioral" }), q(2, "easy", { type: "technical" }), q(3, "easy", { type: "behavioral" })],
    "interview"
  );
  const { filtered } = visible(list, { type: "behavioral" }, 50);
  assert.deepEqual(ids(filtered), [oid(3), oid(1)]);
});

test("load more: each page extends the previous one without reordering", () => {
  const sorted = mixed();
  const first = visible(sorted, {}, 5).shown;
  const second = visible(sorted, {}, 10).shown;
  const third = visible(sorted, {}, 15).shown;
  assert.deepEqual(ids(second.slice(0, 5)), ids(first));
  assert.deepEqual(ids(third.slice(0, 10)), ids(second));
  assert.deepEqual(ids(third), ids(sorted));
});

test("numbering: card numbers follow the final display order", () => {
  const sorted = mixed();
  const { shown } = visible(sorted, {}, 3);
  shown.forEach((question, index) => {
    const html = renderToStaticMarkup(
      h(QuestionCard, {
        question,
        index,
        isExpanded: false,
        onToggle: () => {},
        likes: 0,
        hasLiked: false,
        onLike: () => {},
      })
    );
    assert.ok(html.includes(String(index + 1).padStart(2, "0")), `card ${index} shows its number`);
    assert.ok(html.includes(question.question));
  });
});
