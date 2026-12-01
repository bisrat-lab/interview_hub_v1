/**
 * Unit tests for structured question content, the Markdown subset, the
 * write-boundary validator, guest redaction and FAQ structured data.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  resolveQuestionContent,
  resolveCodeLanguage,
  getStructuredDataAnswer,
} from "../../lib/interview/questionContent.ts";
import { parseMarkdown, parseInline } from "../../lib/interview/markdown.ts";
import { redactQuestionsForViewer } from "../../lib/interview/redaction.ts";
import { GUEST_FREE_QUESTION_COUNT } from "../../lib/access/freeTier.ts";
import { generateFAQSchema } from "../../lib/seo/structured-data.ts";
import { structuredQuestionFieldsSchema, refineStructuredQuestion } from "../../lib/validations.ts";
import { questionSchema } from "../../lib/validations.ts";
import { legacyQuestion, enhancedQuestion } from "./fixtures/questions.mjs";

// --- Section resolution ---------------------------------------------------

test("legacy question renders a generic Answer section and inferred code language", () => {
  const c = resolveQuestionContent(legacyQuestion);
  assert.equal(c.answerVariant, "legacy");
  assert.equal(c.primaryAnswer, legacyQuestion.answer);
  assert.equal(c.explanation, null);
  assert.equal(c.code.language, "python"); // previously hard-coded to javascript
  assert.equal(c.code.explanation, null);
  assert.equal(c.realWorldExample, null);
  assert.deepEqual(c.commonMistakes, []);
  assert.deepEqual(c.followUpQuestions, []);
});

test("enhanced question renders quick answer + detailed explanation, legacy answer hidden", () => {
  const c = resolveQuestionContent(enhancedQuestion);
  assert.equal(c.answerVariant, "quick");
  assert.equal(c.primaryAnswer, enhancedQuestion.quickAnswer);
  assert.equal(c.explanation, enhancedQuestion.detailedExplanation);
  assert.equal(c.code.language, "javascript");
  assert.equal(c.code.explanation, enhancedQuestion.codeExplanation);
  assert.equal(c.commonMistakes.length, 3);
  assert.equal(c.followUpQuestions.length, 3);
  assert.equal(c.references.length, 1);
});

test("quickAnswer without detailedExplanation uses legacy answer as the explanation", () => {
  const c = resolveQuestionContent({ ...legacyQuestion, quickAnswer: "Short version." });
  assert.equal(c.primaryAnswer, "Short version.");
  assert.equal(c.explanation, legacyQuestion.answer);
});

test("no duplicated text: explanation identical to quick answer is dropped", () => {
  const c = resolveQuestionContent({ answer: "  Same   text ", quickAnswer: "same text" });
  assert.equal(c.primaryAnswer, "same text");
  assert.equal(c.explanation, null);
});

test("legacy answer + detailedExplanation (no quickAnswer) shows both once", () => {
  const c = resolveQuestionContent({ answer: "A", detailedExplanation: "B" });
  assert.equal(c.answerVariant, "legacy");
  assert.equal(c.primaryAnswer, "A");
  assert.equal(c.explanation, "B");
  assert.equal(resolveQuestionContent({ answer: "A", detailedExplanation: "a" }).explanation, null);
});

test("missing / blank optional fields render nothing", () => {
  const c = resolveQuestionContent({
    answer: "Only answer",
    codeExample: "   ",
    codeExplanation: "orphan explanation",
    realWorldExample: "",
    commonMistakes: ["", "  "],
    followUpQuestions: null,
    references: [{ title: "x", url: "javascript:alert(1)" }],
  });
  assert.equal(c.code, null);
  assert.equal(c.realWorldExample, null);
  assert.deepEqual(c.commonMistakes, []);
  assert.deepEqual(c.followUpQuestions, []);
  assert.deepEqual(c.references, []);
  assert.equal(c.hasAnyContent, true);
});

test("locked/empty question has no content", () => {
  assert.equal(resolveQuestionContent({ answer: "" }).hasAnyContent, false);
});

test("code language: explicit wins, category inferred, unknown -> text", () => {
  assert.equal(resolveCodeLanguage("TypeScript", "javascript"), "typescript");
  assert.equal(resolveCodeLanguage(undefined, "React"), "jsx");
  assert.equal(resolveCodeLanguage(undefined, "Java"), "java");
  assert.equal(resolveCodeLanguage("cobol", "unknown"), "text");
});

// --- Markdown subset ------------------------------------------------------

test("markdown: one paragraph per line (legacy behaviour), lists, fences, inline", () => {
  const blocks = parseMarkdown(
    "Line one with `code`.\nLine **two**.\n- a\n- b\n1. first\n2) second\n```js\nconst x = 1;\n```"
  );
  assert.deepEqual(blocks.map((b) => b.type), ["paragraph", "paragraph", "list", "list", "code"]);
  assert.equal(blocks[2].ordered, false);
  assert.equal(blocks[3].ordered, true);
  assert.equal(blocks[4].language, "js");
  assert.equal(blocks[4].value, "const x = 1;");
  assert.deepEqual(blocks[0].children[1], { type: "code", value: "code" });
  assert.equal(blocks[1].children[1].type, "strong");
});

test("markdown: raw HTML stays text, unsafe links are not links", () => {
  const inline = parseInline("<script>alert(1)</script> [x](javascript:alert(1)) [ok](https://developer.mozilla.org)");
  assert.equal(inline[0].type, "text");
  assert.ok(inline[0].value.includes("<script>"));
  const links = inline.filter((n) => n.type === "link");
  assert.equal(links.length, 1);
  assert.equal(links[0].href, "https://developer.mozilla.org");
});

test("markdown: arithmetic asterisks are not bold", () => {
  const inline = parseInline("a * b * c");
  assert.deepEqual(inline, [{ type: "text", value: "a * b * c" }]);
});

// --- Write-boundary validation ------------------------------------------

const adminSchema = questionSchema
  .merge(structuredQuestionFieldsSchema)
  .superRefine(refineStructuredQuestion);
const baseInput = {
  question: "What is a closure in JavaScript?",
  answer: "A closure is a function bundled with references to its lexical environment.",
  category: "javascript",
  level: "medium",
  type: "Technical",
  interview: "language",
};

test("validation: legacy-shaped input still passes and gains no new keys", () => {
  const r = adminSchema.safeParse(baseInput);
  assert.equal(r.success, true);
  for (const key of ["quickAnswer", "commonMistakes", "tags", "references", "contentVersion"]) {
    assert.equal(r.data[key], undefined, key);
  }
});

test("validation: blank structured fields normalise to undefined", () => {
  const r = adminSchema.safeParse({ ...baseInput, quickAnswer: "  ", commonMistakes: [], tags: [] });
  assert.equal(r.success, true);
  assert.equal(r.data.quickAnswer, undefined);
  assert.equal(r.data.commonMistakes, undefined);
  assert.equal(r.data.tags, undefined);
});

test("validation: rejects bad enum, unsafe reference, duplicate quick answer, orphan code fields", () => {
  assert.equal(adminSchema.safeParse({ ...baseInput, codeLanguage: "cobol", codeExample: "x" }).success, false);
  assert.equal(adminSchema.safeParse({ ...baseInput, reviewStatus: "published" }).success, false);
  assert.equal(
    adminSchema.safeParse({ ...baseInput, references: [{ title: "x", url: "javascript:alert(1)" }] }).success,
    false
  );
  assert.equal(adminSchema.safeParse({ ...baseInput, quickAnswer: baseInput.answer }).success, false);
  assert.equal(adminSchema.safeParse({ ...baseInput, codeExplanation: "explains nothing" }).success, false);
  assert.equal(adminSchema.safeParse({ ...baseInput, contentVersion: 99 }).success, false);
});

test("validation: full enhanced sample passes", () => {
  const { _id, likes, createdBy, createdAt, updatedAt, description, ...input } = enhancedQuestion;
  const r = adminSchema.safeParse({ ...input, interview: "language" });
  assert.equal(r.success, true, JSON.stringify(r.error?.issues));
  // Server-controlled fields are stripped (mass-assignment protection).
  assert.equal(adminSchema.safeParse({ ...baseInput, likes: 999 }).data.likes, undefined);
});

// --- Redaction (guest access) -------------------------------------------

test("redaction: locked guest questions carry no legacy or structured content", () => {
  const list = Array.from({ length: GUEST_FREE_QUESTION_COUNT + 2 }, (_, i) => ({ ...enhancedQuestion, _id: `id${i}` }));
  const publicIds = list.slice(0, GUEST_FREE_QUESTION_COUNT).map((q) => q._id);
  const guest = redactQuestionsForViewer(list, false, publicIds);
  assert.equal(guest.slice(0, GUEST_FREE_QUESTION_COUNT).every((q) => !q.isLocked && q.quickAnswer), true);
  for (const q of guest.slice(GUEST_FREE_QUESTION_COUNT)) {
    assert.equal(q.isLocked, true);
    assert.equal(q.answer, "");
    assert.deepEqual(Object.keys(q), ["_id", "question", "category", "level", "type", "likes", "answer", "isLocked"]);
  }
  const serialized = JSON.stringify(guest.slice(GUEST_FREE_QUESTION_COUNT));
  for (const leak of [enhancedQuestion.quickAnswer, enhancedQuestion.commonMistakes[0], enhancedQuestion.codeExample]) {
    assert.equal(serialized.includes(leak), false);
  }
});

test("redaction: signed-in users get the unmodified list", () => {
  const list = [legacyQuestion, enhancedQuestion];
  assert.equal(redactQuestionsForViewer(list, true, []), list);
});

test("redaction: locked legacy questions lose answer, description and code", () => {
  const legacy = { ...legacyQuestion, _id: "legacy-locked" };
  const open = { ...legacyQuestion, _id: "legacy-open" };
  const [unlocked, locked] = redactQuestionsForViewer([open, legacy], false, ["legacy-open"]);
  assert.equal(unlocked, open);
  assert.equal(locked.isLocked, true);
  assert.equal(locked.answer, "");
  for (const key of ["description", "codeExample"]) assert.equal(key in locked, false, key);
  const json = JSON.stringify(locked);
  for (const leak of [legacyQuestion.answer, legacyQuestion.codeExample, legacyQuestion.description].filter(Boolean)) {
    assert.equal(json.includes(leak), false);
  }
});

test("redaction: an enhanced-v2 question outside the public set has every protected field removed", () => {
  const [locked] = redactQuestionsForViewer([{ ...enhancedQuestion, _id: "v2" }], false, ["someone-else"]);
  for (const key of Object.keys(enhancedQuestion)) {
    if (["_id", "question", "category", "level", "type", "likes", "answer"].includes(key)) continue;
    assert.equal(key in locked, false, `${key} leaked`);
  }
});

// --- Structured data ----------------------------------------------------

test("FAQ schema: legacy answer unchanged, enhanced uses visible quick answer", () => {
  const schema = generateFAQSchema([legacyQuestion, enhancedQuestion]);
  assert.equal(schema.mainEntity[0].acceptedAnswer.text, legacyQuestion.answer);
  assert.equal(schema.mainEntity[1].acceptedAnswer.text, enhancedQuestion.quickAnswer);
  assert.equal(getStructuredDataAnswer({ answer: "  padded  " }), "padded");
});
