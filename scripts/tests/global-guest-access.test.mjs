/**
 * Global guest layout + access policy (docs/GLOBAL_GUEST_QUESTION_ACCESS_PLAN.md).
 *
 * Covers, for both guest access policies ("preview" = current production,
 * "strict" = proposed, behind GUEST_ACCESS_POLICY):
 * - the policy flag itself (default, typo fallback, rollback);
 * - that strict turns off every quick-answer preview without touching the
 *   approval allowlists;
 * - the Easy/Medium/Hard access matrix on real category snapshots
 *   (JavaScript, TypeScript, React, Next.js, Python, Node.js);
 * - that the existing 8 fully free questions are byte-for-byte unchanged;
 * - signed-in passthrough; role-based Junior/Mid/Senior access;
 * - the grouped-layout gate for every registered category and level.
 *
 * HTML and CSS have no fixture snapshot; they are covered by the live check
 * scripts/security/guest-access-matrix-check.mjs (all 12 technologies).
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  DEFAULT_GUEST_ACCESS_POLICY,
  getGuestAccessPolicy,
  isStrictGuestAccessPolicy,
} from "../../lib/access/guestAccessPolicy.ts";
import {
  QUICK_ANSWER_PREVIEW_PILOT,
  getPilotCandidateIds,
  isQuickAnswerPreviewPilotEnabled,
  selectGuestQuickAnswerPreviews,
} from "../../lib/access/quickAnswerPreview.ts";
import {
  GUEST_GROUPED_LAYOUT_LEVELS,
  isGuestGroupedLayoutEnabled,
} from "../../lib/access/guestQuestionLayout.ts";
import { redactQuestionsForViewer } from "../../lib/interview/redaction.ts";
import { numberQuestions, partitionGuestQuestions } from "../../lib/interview/guestGrouping.ts";
import { selectGuestPublicQuestionIds, sortQuestionsBeginnerFirst } from "../../lib/data/questionQuery.ts";
import { matchesQuestionFilters } from "../../lib/interview/taxonomy.ts";
import { GUEST_FREE_QUESTION_COUNT } from "../../lib/access/freeTier.ts";
import {
  DIFFICULTY_LEVELS,
  EXPERIENCE_LEVELS,
  LANGUAGE_CATEGORIES,
  PROFESSION_CATEGORIES,
  QUESTION_TYPES,
} from "../../lib/seo/categories.ts";
import GuestRegistrationCTA, { guestCtaHeading } from "../../components/question/GuestRegistrationCTA.tsx";
import { nextCategory, reactCategory } from "./fixtures/pilotCategories.mjs";
import { javascriptCategory, nodeCategory, pythonCategory, typescriptCategory } from "./fixtures/phase2c1Categories.mjs";

const PREVIEW = {};
const STRICT = { GUEST_ACCESS_POLICY: "strict" };
const PROTECTED = ["detailedExplanation", "codeExample", "codeExplanation", "realWorldExample", "commonMistakes",
  "followUpQuestions", "references", "description", "tags", "contentVersion", "reviewStatus"];

const TECHS = [
  // [label, slug, dbCategory, data, approved Medium previews under "preview"]
  ["JavaScript", "javascript", "Javascript", javascriptCategory, 8],
  ["TypeScript", "typescript", "TypeScript", typescriptCategory, 8],
  ["React", "react", "React", reactCategory, 0],
  ["Next.js", "next", "Next.js", nextCategory, 8],
  ["Python", "python", "Python", pythonCategory, 7],
  ["Node.js", "node", "Node", nodeCategory, 8],
];

/**
 * Exactly what /interview/language-specific/<slug>/<level> builds, with the
 * policy applied the way the server applies it (cachedFetchers + redaction).
 */
function levelPage(data, dbCategory, level, { env = PREVIEW, signedIn = false } = {}) {
  const publicIds = selectGuestPublicQuestionIds(data, "interview", { entryLevelOnly: isStrictGuestAccessPolicy(env) });
  const previews = selectGuestQuickAnswerPreviews(data, "interview", dbCategory, { fullyPublicIds: publicIds, env });
  const page = sortQuestionsBeginnerFirst(data, "interview", "likes").filter((q) =>
    matchesQuestionFilters(q, { level, type: "", search: "" })
  );
  const list = redactQuestionsForViewer(page, signedIn, publicIds, previews);
  return { page, publicIds, previews, list, groups: partitionGuestQuestions(numberQuestions(list)) };
}

function protectedKeysOf(obj) {
  return PROTECTED.filter((k) => k in obj).concat(typeof obj.answer === "string" && obj.answer.length > 0 ? ["answer"] : []);
}

// --- Policy flag ----------------------------------------------------------

test("policy: default is 'preview' (strict needs explicit activation)", () => {
  assert.equal(DEFAULT_GUEST_ACCESS_POLICY, "preview");
  assert.equal(getGuestAccessPolicy({}), "preview");
  assert.equal(getGuestAccessPolicy({ GUEST_ACCESS_POLICY: "" }), "preview");
  assert.equal(isStrictGuestAccessPolicy({}), false);
});

test("policy: only exact 'strict'/'preview' are recognised; typos fall back to the default", () => {
  for (const v of ["strict", "STRICT", " Strict "]) assert.equal(getGuestAccessPolicy({ GUEST_ACCESS_POLICY: v }), "strict", v);
  for (const v of ["preview", "PREVIEW"]) assert.equal(getGuestAccessPolicy({ GUEST_ACCESS_POLICY: v }), "preview", v);
  for (const v of ["strcit", "on", "1", "true", "locked"]) {
    assert.equal(getGuestAccessPolicy({ GUEST_ACCESS_POLICY: v }), "preview", v);
  }
});

test("policy: strict turns every preview off and reads nothing; allowlists untouched", () => {
  const before = JSON.stringify(QUICK_ANSWER_PREVIEW_PILOT);
  const approvedTotal = QUICK_ANSWER_PREVIEW_PILOT.scopes.reduce((n, s) => n + s.approved.length, 0);
  assert.equal(approvedTotal, 39, "39 approved Medium quick answers");
  assert.equal(isQuickAnswerPreviewPilotEnabled(QUICK_ANSWER_PREVIEW_PILOT, PREVIEW), true);
  assert.equal(isQuickAnswerPreviewPilotEnabled(QUICK_ANSWER_PREVIEW_PILOT, STRICT), false);
  for (const [, , dbCategory, data, expected] of TECHS) {
    // No candidate IDs -> getCachedGuestQuickAnswerPreviews skips the DB read entirely.
    // (Production calls this with process.env for both `enabled` and `env`.)
    const ids = (env) => getPilotCandidateIds("interview", dbCategory, QUICK_ANSWER_PREVIEW_PILOT,
      isQuickAnswerPreviewPilotEnabled(QUICK_ANSWER_PREVIEW_PILOT, env), env);
    assert.deepEqual(ids(STRICT), []);
    assert.equal(ids(PREVIEW).length, expected);
    assert.equal(selectGuestQuickAnswerPreviews(data, "interview", dbCategory, { env: STRICT }).size, 0);
  }
  assert.equal(JSON.stringify(QUICK_ANSWER_PREVIEW_PILOT), before, "approval lists are not mutated");
});

test("policy rollback: strict -> preview restores the exact same preview set", () => {
  for (const [, , dbCategory, data] of TECHS) {
    const a = levelPage(data, dbCategory, "medium", { env: PREVIEW });
    levelPage(data, dbCategory, "medium", { env: STRICT });
    const b = levelPage(data, dbCategory, "medium", { env: { GUEST_ACCESS_POLICY: "preview" } });
    assert.deepEqual([...b.previews.entries()], [...a.previews.entries()], dbCategory);
  }
});

// --- Fully free set -------------------------------------------------------

test("free set: the existing 8 fully free questions are all Easy and identical under both policies", () => {
  for (const [label, , , data] of TECHS) {
    const existing = selectGuestPublicQuestionIds(data, "interview");
    const strict = selectGuestPublicQuestionIds(data, "interview", { entryLevelOnly: true });
    assert.equal(existing.length, GUEST_FREE_QUESTION_COUNT, label);
    assert.deepEqual(strict, existing, `${label}: strict keeps exactly the existing set`);
    const byId = new Map(data.map((q) => [String(q._id), q]));
    assert.ok(existing.every((id) => byId.get(id).level.toLowerCase() === "easy"), `${label}: all Easy`);
  }
});

test("free set: entry-level guard only removes, never adds (category with < 8 Easy)", () => {
  // Synthetic category: 5 Easy, 6 Medium. Existing rule would free 5 Easy + 3 Medium.
  const q = (i, level) => ({ _id: `aaaaaaaaaaaaaaaaaaaaaa${String(i).padStart(2, "0")}`, level });
  const data = [...[0, 1, 2, 3, 4].map((i) => q(i, "easy")), ...[5, 6, 7, 8, 9, 10].map((i) => q(i, "medium"))];
  const existing = selectGuestPublicQuestionIds(data, "interview");
  const strict = selectGuestPublicQuestionIds(data, "interview", { entryLevelOnly: true });
  assert.equal(existing.length, 8);
  assert.equal(strict.length, 5);
  assert.ok(strict.every((id) => existing.includes(id)), "subset of the existing set");
  assert.ok(strict.every((id) => data.find((d) => d._id === id).level === "easy"));
  // Profession entry level is Junior.
  const roles = [q(0, "junior"), q(1, "mid"), q(2, "senior")];
  assert.deepEqual(selectGuestPublicQuestionIds(roles, "profession", { entryLevelOnly: true }), [roles[0]._id]);
});

// --- Access matrix: language-specific Easy / Medium / Hard ----------------

for (const [label, , dbCategory, data, approved] of TECHS) {
  test(`matrix ${label}: Easy keeps its 8 full answers unchanged; other Easy titles only`, () => {
    for (const env of [PREVIEW, STRICT]) {
      const { page, publicIds, list, groups } = levelPage(data, dbCategory, "easy", { env });
      const full = list.filter((x) => x.isLocked !== true);
      assert.equal(full.length, GUEST_FREE_QUESTION_COUNT);
      assert.deepEqual(full.map((x) => String(x._id)).sort(), [...publicIds].sort());
      // Free objects are the original documents (every section intact).
      for (const x of full) assert.equal(x, page.find((p) => p._id === x._id));
      for (const x of list.filter((y) => y.isLocked === true)) {
        assert.deepEqual(protectedKeysOf(x), [], `${label} easy locked ${x._id}`);
        assert.notEqual(x.quickAnswerPreview, true);
        assert.equal(typeof x.question, "string");
      }
      assert.equal(groups.readable.length, GUEST_FREE_QUESTION_COUNT);
      assert.equal(groups.locked.length, page.length - GUEST_FREE_QUESTION_COUNT);
    }
  });

  test(`matrix ${label}: Medium — strict locks all; preview keeps ${approved} quick answers`, () => {
    const strict = levelPage(data, dbCategory, "medium", { env: STRICT });
    assert.equal(strict.list.length, strict.page.length);
    assert.ok(strict.list.length > 0);
    for (const x of strict.list) {
      assert.equal(x.isLocked, true);
      assert.equal(x.quickAnswerPreview, undefined);
      assert.equal("quickAnswer" in x, false, "no quick answer in strict mode");
      assert.deepEqual(protectedKeysOf(x), []);
    }
    assert.equal(strict.groups.readable.length, 0);
    assert.equal(strict.groups.locked.length, strict.page.length);

    const preview = levelPage(data, dbCategory, "medium", { env: PREVIEW });
    assert.equal(preview.list.filter((x) => x.quickAnswerPreview === true).length, approved);
    assert.equal(preview.list.filter((x) => x.isLocked !== true).length, 0, "no fully free Medium answers");
  });

  test(`matrix ${label}: Hard — titles only under both policies`, () => {
    for (const env of [PREVIEW, STRICT]) {
      const { list, page, groups } = levelPage(data, dbCategory, "hard", { env });
      assert.equal(list.length, page.length);
      assert.ok(list.every((x) => x.isLocked === true && x.quickAnswerPreview !== true && protectedKeysOf(x).length === 0));
      // Titles and IDs are the stored ones (nothing invented or renumbered).
      assert.deepEqual(list.map((x) => [x._id, x.question]), page.map((p) => [p._id, p.question]));
      assert.equal(groups.readable.length, 0);
    }
  });

  test(`matrix ${label}: signed-in users get the full, unmodified list under both policies`, () => {
    for (const env of [PREVIEW, STRICT]) {
      for (const level of DIFFICULTY_LEVELS) {
        const { page, list } = levelPage(data, dbCategory, level, { env, signedIn: true });
        assert.equal(list, page, `${label} ${level}`);
      }
    }
  });
}

test("matrix: strict changes only Medium previews (Easy/Hard identical to preview policy)", () => {
  for (const [label, , dbCategory, data] of TECHS) {
    for (const level of ["easy", "hard"]) {
      const a = levelPage(data, dbCategory, level, { env: PREVIEW }).list;
      const b = levelPage(data, dbCategory, level, { env: STRICT }).list;
      assert.deepEqual(b, a, `${label} ${level}`);
    }
  }
});

// --- Role-based: Junior / Mid / Senior ------------------------------------

test("roles: 8 Junior fully free; Mid/Senior locked; identical under both policies", () => {
  // Synthetic role category shaped like the live ones (15 Junior / 20 Mid / 15 Senior).
  const levels = [...Array(15).fill("junior"), ...Array(20).fill("mid"), ...Array(15).fill("senior")];
  const data = levels.map((level, i) => {
    const id = `bbbbbbbbbbbbbbbbbbbbbb${String(i).padStart(2, "0")}`;
    return { _id: id, question: `Role question ${i}`, category: "frontend", level, type: "technical", answer: `SECRET-${id}`, codeExample: `SECRET-CODE-${id}` };
  });
  for (const env of [PREVIEW, STRICT]) {
    const publicIds = selectGuestPublicQuestionIds(data, "profession", { entryLevelOnly: isStrictGuestAccessPolicy(env) });
    // Role routes pass no previews (no profession scope exists).
    assert.deepEqual(getPilotCandidateIds("profession", "frontend", QUICK_ANSWER_PREVIEW_PILOT,
      isQuickAnswerPreviewPilotEnabled(QUICK_ANSWER_PREVIEW_PILOT, env), env), []);
    for (const level of EXPERIENCE_LEVELS) {
      const page = data.filter((q) => q.level === level);
      const list = redactQuestionsForViewer(page, false, publicIds);
      const full = list.filter((x) => x.isLocked !== true);
      assert.equal(full.length, level === "junior" ? 8 : 0, `${level}`);
      assert.ok(list.filter((x) => x.isLocked).every((x) => x.answer === "" && !("codeExample" in x)));
      assert.equal(redactQuestionsForViewer(page, true, publicIds), page, "signed-in passthrough");
    }
  }
});

// --- Grouped layout gate --------------------------------------------------

test("gate: grouped layout levels mirror the route levels", () => {
  assert.deepEqual([...GUEST_GROUPED_LAYOUT_LEVELS.interview], [...DIFFICULTY_LEVELS]);
  assert.deepEqual([...GUEST_GROUPED_LAYOUT_LEVELS.profession], [...EXPERIENCE_LEVELS]);
});

test("gate: on for every registered category x level; off for type pages", () => {
  for (const c of LANGUAGE_CATEGORIES) {
    for (const filter of DIFFICULTY_LEVELS) {
      assert.equal(isGuestGroupedLayoutEnabled({ model: "interview", categorySlug: c.slug, filter }, {}), true, `${c.slug}/${filter}`);
    }
    for (const filter of QUESTION_TYPES) {
      assert.equal(isGuestGroupedLayoutEnabled({ model: "interview", categorySlug: c.slug, filter }, {}), false, `${c.slug}/${filter}`);
    }
  }
  for (const c of PROFESSION_CATEGORIES) {
    for (const filter of EXPERIENCE_LEVELS) {
      assert.equal(isGuestGroupedLayoutEnabled({ model: "profession", categorySlug: c.slug, filter }, {}), true, `${c.slug}/${filter}`);
    }
    for (const filter of [...QUESTION_TYPES, "easy"]) {
      assert.equal(isGuestGroupedLayoutEnabled({ model: "profession", categorySlug: c.slug, filter }, {}), false, `${c.slug}/${filter}`);
    }
  }
});

test("gate rollback: GUEST_GROUPED_LAYOUT_DISABLED_PAGES with exact keys and wildcards", () => {
  const on = (model, categorySlug, filter, env) => isGuestGroupedLayoutEnabled({ model, categorySlug, filter }, env);
  let env = { GUEST_GROUPED_LAYOUT_DISABLED_PAGES: "interview:typescript:medium" };
  assert.equal(on("interview", "typescript", "medium", env), false);
  assert.equal(on("interview", "typescript", "easy", env), true);
  env = { GUEST_GROUPED_LAYOUT_DISABLED_PAGES: " profession:*:* , interview:*:HARD " };
  assert.equal(on("profession", "frontend", "junior", env), false);
  assert.equal(on("interview", "python", "hard", env), false);
  assert.equal(on("interview", "python", "medium", env), true);
  env = { GUEST_GROUPED_LAYOUT_DISABLED_PAGES: "garbage,interview:react,::" };
  assert.equal(on("interview", "react", "medium", env), true, "malformed entries are ignored");
  assert.equal(on("interview", "react", "medium", { GUEST_GROUPED_LAYOUT: "off" }), false);
});

// --- CTA copy ---------------------------------------------------------------

test("CTA: copy matches what is above it; role pages use the secondary theme", () => {
  assert.equal(guestCtaHeading(12, true), "Unlock the remaining 12 answers for free");
  assert.equal(guestCtaHeading(20, false), "Unlock all 20 answers for free");
  assert.equal(guestCtaHeading(1, false), "Unlock this answer for free");
  assert.equal(guestCtaHeading(1, true), "Unlock the remaining answer for free");
  const role = renderToStaticMarkup(React.createElement(GuestRegistrationCTA, { lockedCount: 20, hasReadable: false, accent: "secondary" }));
  assert.match(role, /Unlock all 20 answers for free/);
  assert.match(role, /gradient-secondary/);
  assert.doesNotMatch(role, /gradient-primary/);
  const lang = renderToStaticMarkup(React.createElement(GuestRegistrationCTA, { lockedCount: 12 }));
  assert.match(lang, /gradient-primary/);
  assert.match(lang, /Unlock the remaining 12 answers for free/);
});
