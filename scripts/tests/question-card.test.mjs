/**
 * Regression tests for the shared question card used by the language-specific
 * AND role-based sections: section labels/ordering per context, legacy vs
 * enhanced rendering, optional sections, server-rendered code, locked cards,
 * and the ProfessionQuestion schema accepting structured fields.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { getSectionLabels } from "../../lib/interview/questionContent.ts";
import { redactQuestionsForViewer } from "../../lib/interview/redaction.ts";
import { GUEST_FREE_QUESTION_COUNT } from "../../lib/access/freeTier.ts";
import QuestionCard from "../../components/question/QuestionCard.tsx";
import LockedQuestionCard from "../../components/LockedQuestionCard.tsx";
import { buildSignInHref } from "../../lib/auth/signInRedirect.ts";
import { legacyQuestion, enhancedQuestion } from "./fixtures/questions.mjs";

const h = React.createElement;

function renderCard(question, props = {}) {
  return renderToStaticMarkup(
    h(QuestionCard, {
      question,
      index: 0,
      isExpanded: true,
      onToggle: () => {},
      likes: question.likes ?? 0,
      hasLiked: false,
      onLike: () => {},
      ...props,
    })
  );
}

/** Role-based fixtures: same shapes as production profession documents. */
const legacyRoleQuestion = {
  _id: "665f1c2ab1f0c1a2b3c4d600",
  question: "How do you decide between client-side and server-side rendering for a page?",
  answer: "It depends on how dynamic and personalised the content is.\nSEO-critical, mostly static pages favour server rendering.",
  category: "frontend",
  level: "mid",
  type: "technical",
  likes: 3,
};

const behavioralRoleQuestion = {
  _id: "665f1c2ab1f0c1a2b3c4d601",
  question: "Tell me about a time you disagreed with a product decision.",
  answer: "Explain the context, how you raised the concern with data, and what you learned.",
  quickAnswer: "Show that you disagree respectfully, back it with evidence, and commit once a decision is made.",
  realWorldExample: "I flagged that a redesign removed keyboard access; we shipped a fix before launch.",
  codeExample: "// not usually relevant, but shown when stored",
  category: "frontend",
  level: "senior",
  type: "behavioral",
  likes: 0,
};

// --- Section labels -------------------------------------------------------

test("labels: language-specific context keeps its original labels and order", () => {
  assert.deepEqual(getSectionLabels({ type: "technical" }), {
    code: "Code example",
    realWorld: "Real-world example",
    realWorldFirst: false,
  });
  // Behavioral language questions keep the original order too.
  assert.equal(getSectionLabels({ type: "behavioral" }, "language").realWorldFirst, false);
});

test("labels: role context uses role wording; behavioral surfaces the scenario first", () => {
  assert.deepEqual(getSectionLabels({ type: "technical" }, "role"), {
    code: "Practical code example",
    realWorld: "Real-world scenario",
    realWorldFirst: false,
  });
  assert.deepEqual(getSectionLabels({ type: "Behavioral" }, "role"), {
    code: "Practical code example",
    realWorld: "Example scenario",
    realWorldFirst: true,
  });
});

// --- Card rendering -------------------------------------------------------

test("card: default (language) markup is unchanged for legacy questions", () => {
  const html = renderCard(legacyQuestion);
  assert.match(html, />Answer</);
  assert.match(html, />Code example</);
  assert.doesNotMatch(html, /Quick interview answer/);
  assert.doesNotMatch(html, /Practical code example/);
  assert.match(html, /gradient-primary/);
});

test("card: legacy role question renders the generic answer and no empty sections", () => {
  const html = renderCard(legacyRoleQuestion, { context: "role", accent: "secondary" });
  assert.match(html, />Answer</);
  assert.match(html, /SEO-critical, mostly static pages favour server rendering\./);
  for (const absent of [
    "Quick interview answer",
    "Detailed explanation",
    "Practical code example",
    "Real-world scenario",
    "Common interview mistakes",
    "Follow-up questions",
    "References",
  ]) {
    assert.ok(!html.includes(absent), `unexpected section: ${absent}`);
  }
  assert.match(html, /gradient-secondary/);
  assert.match(html, /mid/); // seniority badge
});

test("card: enhanced question in role context renders every structured section", () => {
  const html = renderCard(enhancedQuestion, { context: "role" });
  for (const heading of [
    "Quick interview answer",
    "Detailed explanation",
    "Practical code example",
    "Real-world scenario",
    "Common interview mistakes",
    "Follow-up questions",
    "References",
  ]) {
    assert.ok(html.includes(heading), `missing section: ${heading}`);
  }
  // The legacy answer is not repeated when detailedExplanation exists.
  assert.ok(!html.includes(enhancedQuestion.answer));
});

test("card: behavioral role question shows the scenario before any code", () => {
  const html = renderCard(behavioralRoleQuestion, { context: "role" });
  const scenario = html.indexOf("Example scenario");
  const code = html.indexOf("Practical code example");
  assert.ok(scenario > -1 && code > -1);
  assert.ok(scenario < code, "scenario should precede code for behavioral questions");
});

test("card: no code section when the question has no code", () => {
  const { codeExample, ...noCode } = behavioralRoleQuestion;
  const html = renderCard(noCode, { context: "role" });
  assert.ok(!html.includes("Practical code example"));
  assert.ok(!html.includes("qc-code"));
});

test("card: answer panel is in the server HTML but hidden until expanded", () => {
  const html = renderCard(legacyRoleQuestion, { isExpanded: false });
  assert.match(html, /hidden=""/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /Show answer/);
  assert.match(html, /SEO-critical/); // still crawlable
});

test("code block: server HTML has readable, escaped code without loading Prism", () => {
  const html = renderCard({
    ...legacyRoleQuestion,
    codeExample: 'const el = "<script>alert(1)</script>";',
    codeLanguage: "javascript",
  });
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.ok(!html.includes("<script>alert"), "code must be escaped");
  assert.ok(!html.includes('class="token'), "highlighting is applied client-side after load");
});

// --- Progressive disclosure (Quick answer + Learn more) -------------------

/** Returns the Learn more button's attributes and the id/hidden state of the panel it controls. */
function learnMore(html) {
  const button = html.match(/<button[^>]*aria-controls="([^"]+)"[^>]*>(Learn more|Show less)/);
  if (!button) return null;
  const id = button[1];
  const panel = html.match(new RegExp(`<div id="${id.replace(/[:]/g, "\\$&")}"([^>]*)>`));
  return {
    tag: button[0],
    id,
    panelHidden: Boolean(panel && /\shidden=""/.test(panel[1])),
    panelIndex: html.indexOf(`id="${id}"`),
  };
}

test("card: hashtag tags are not rendered in the header (data unchanged)", () => {
  const html = renderCard(enhancedQuestion);
  for (const tag of enhancedQuestion.tags) assert.ok(!html.includes(`#${tag}`), `tag badge rendered: ${tag}`);
  assert.deepEqual(enhancedQuestion.tags, ["closures", "scope", "functions"]);
});

test("card: enhanced question shows the quick answer, then a collapsed Learn more", () => {
  for (const context of ["language", "role"]) {
    const html = renderCard(enhancedQuestion, { context });
    const lm = learnMore(html);
    assert.ok(lm, "Learn more control missing");
    assert.match(lm.tag, /aria-expanded="false"/);
    assert.match(lm.tag, /type="button"/);
    assert.ok(lm.panelHidden, "deeper content should start collapsed");
    const quick = html.indexOf("Quick interview answer");
    assert.ok(quick > -1 && quick < lm.panelIndex, "quick answer must sit outside the collapsed panel");
    // Deeper sections are server-rendered inside the collapsed panel.
    for (const heading of ["Detailed explanation", "Common interview mistakes", "Follow-up questions", "References"]) {
      assert.ok(html.indexOf(heading) > lm.panelIndex, `${heading} should be inside Learn more`);
    }
    assert.ok(html.indexOf("debounced search handler relies on closures") > lm.panelIndex);
  }
});

test("card: quick-answer-only question has no Learn more control", () => {
  const html = renderCard({
    _id: "q-only",
    question: "What does `Array.prototype.at` return for -1?",
    quickAnswer: "The last element of the array.",
    category: "javascript",
    level: "easy",
    type: "technical",
  });
  assert.match(html, /Quick interview answer/);
  assert.equal(learnMore(html), null);
});

test("card: legacy question keeps the generic Answer label; code moves behind Learn more", () => {
  const html = renderCard(legacyQuestion);
  assert.match(html, />Answer</);
  assert.doesNotMatch(html, /Quick interview answer/);
  const lm = learnMore(html);
  assert.ok(lm && lm.panelHidden);
  assert.ok(html.indexOf("Lists are mutable") < lm.panelIndex, "legacy answer must stay visible");
  assert.ok(html.indexOf("qc-code") > lm.panelIndex, "code example belongs to Learn more");
  // The legacy answer is rendered exactly once.
  assert.equal(html.split("Lists are mutable").length - 1, 1);
});

test("card: legacy question without extra content has no Learn more", () => {
  assert.equal(learnMore(renderCard(legacyRoleQuestion, { context: "role" })), null);
});

test("card: content without a primary answer is shown directly, not behind Learn more", () => {
  const html = renderCard({
    _id: "code-only",
    question: "Predict the output.",
    codeExample: "console.log(typeof null);",
    category: "javascript",
    level: "easy",
    type: "technical",
  });
  assert.equal(learnMore(html), null);
  assert.ok(html.includes("qc-code"));
  assert.doesNotMatch(html, /<div id="[^"]+-more" hidden=""/);
});

test("card: hiding the answer keeps Learn more collapsed and content server-rendered", () => {
  const html = renderCard(enhancedQuestion, { isExpanded: false });
  const lm = learnMore(html);
  assert.ok(lm && lm.panelHidden);
  assert.match(lm.tag, /aria-expanded="false"/);
  assert.ok(html.includes("Detailed explanation"));
});

// --- Locked cards ---------------------------------------------------------

test("locked: guest view of a role list renders no answer content", () => {
  const list = Array.from({ length: GUEST_FREE_QUESTION_COUNT + 1 }, (_, i) => ({
    ...behavioralRoleQuestion,
    _id: `id-${i}`,
  }));
  const publicIds = list.slice(0, GUEST_FREE_QUESTION_COUNT).map((q) => q._id);
  const locked = redactQuestionsForViewer(list, false, publicIds).at(-1);
  assert.equal(locked.isLocked, true);
  const html = renderToStaticMarkup(h(LockedQuestionCard, { question: locked }));
  assert.match(html, /Question locked/);
  assert.ok(html.includes(behavioralRoleQuestion.question));
  for (const secret of [
    behavioralRoleQuestion.answer,
    behavioralRoleQuestion.quickAnswer,
    behavioralRoleQuestion.realWorldExample,
    behavioralRoleQuestion.codeExample,
  ]) {
    assert.ok(!html.includes(secret), "locked card leaked answer content");
  }
});

test("locked: 'Sign in' is a link to the sign-in page; the rest stays plain text", () => {
  for (const question of [legacyQuestion, behavioralRoleQuestion]) {
    const html = renderToStaticMarkup(h(LockedQuestionCard, { question: { ...question, isLocked: true } }));
    assert.match(html, /<a[^>]*href="\/sign-in"[^>]*>Sign in<\/a>\s*for free to read the answer/);
    // Only the link is interactive: one anchor, the card itself is not a link.
    assert.equal((html.match(/<a\b/g) || []).length, 1);
    assert.match(html, /focus-visible:ring-2/);
  }
});

test("sign-in redirect: keeps internal path + query, rejects external targets", () => {
  assert.equal(
    buildSignInHref("/interview/language-specific/react?level=easy&page=2", "/sign-in"),
    "/sign-in?redirect_url=%2Finterview%2Flanguage-specific%2Freact%3Flevel%3Deasy%26page%3D2"
  );
  for (const bad of ["https://evil.com", "//evil.com", "/\\evil.com", "javascript:alert(1)", "", null, "/a\nb"]) {
    assert.equal(buildSignInHref(bad, "/sign-in"), "/sign-in", `should reject ${JSON.stringify(bad)}`);
  }
  assert.equal(buildSignInHref("/sign-in/factor-one", "/sign-in"), "/sign-in");
});

// --- Profession schema ----------------------------------------------------

test("ProfessionQuestion schema accepts structured fields and adds nothing to legacy docs", async () => {
  // The model files use CJS named imports that only Next's bundler resolves,
  // so build an equivalent schema from the shared definition here and check
  // the profession model actually spreads that definition.
  const { default: mongoose } = await import("mongoose");
  const { structuredQuestionSchemaFields } = await import("../../lib/models/structuredQuestionFields.ts");
  const source = readFileSync(new URL("../../lib/models/professionQuestion.model.ts", import.meta.url), "utf8");
  assert.match(source, /\.\.\.structuredQuestionSchemaFields/);

  const schema = new mongoose.Schema({
    question: String,
    answer: String,
    category: String,
    level: String,
    type: String,
    likes: { type: Number, default: 0 },
    ...structuredQuestionSchemaFields,
  });
  const Model = mongoose.models.TestProfessionQuestion || mongoose.model("TestProfessionQuestion", schema);

  for (const path of ["quickAnswer", "realWorldExample", "commonMistakes", "references", "contentVersion"]) {
    assert.ok(Model.schema.path(path), `missing schema path: ${path}`);
  }
  const { _id: _a, ...legacyFields } = legacyRoleQuestion;
  const legacyDoc = new Model(legacyFields).toObject();
  for (const key of ["commonMistakes", "followUpQuestions", "tags", "references", "quickAnswer", "contentVersion"]) {
    assert.ok(!(key in legacyDoc), `legacy document gained ${key}`);
  }
  const { _id: _b, ...behavioralFields } = behavioralRoleQuestion;
  const enhancedDoc = new Model({ ...behavioralFields, commonMistakes: ["Blaming others"] }).toObject();
  assert.equal(enhancedDoc.quickAnswer, behavioralRoleQuestion.quickAnswer);
  assert.deepEqual(enhancedDoc.commonMistakes, ["Blaming others"]);
  assert.ok(new Model({ ...legacyFields, codeLanguage: "cobol" }).validateSync()?.errors.codeLanguage);
});

test("code blocks wrap long lines visually and render the source unchanged", async () => {
  const { default: QuestionCodeBlock } = await import("../../components/question/QuestionCodeBlock.tsx");
  // prismHighlight.ts uses extensionless bundler imports; load the same grammars via CJS here.
  const require = (await import("node:module")).createRequire(import.meta.url);
  const Prism = require("prismjs");
  for (const g of ["markup", "clike", "javascript", "typescript", "jsx", "tsx"]) require(`prismjs/components/prism-${g}`);
  const grammar = { html: "markup", tsx: "tsx", javascript: "javascript", typescript: "typescript" };
  const highlightCode = (code, lang) => Prism.highlight(code, Prism.languages[grammar[lang]], grammar[lang]);
  const decode = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#(39|x27);/g, "'").replace(/&amp;/g, "&");
  const cases = [
    ["html", '<main><h1>Find a course</h1><form><label for="query">Course name</label><input id="query" name="query" required /><button type="submit">Search</button></form></main>'],
    ["html", '<ul>\n  <li><a href="https://example.com/a/very/long/path/that/never/contains/a/space/at/all?x=1&y=2">Link</a></li>\n</ul>'],
    ["tsx", "function Counter({ step = 1 }: { step?: number }) {\n  const [count, setCount] = React.useState(0);\n  return <button onClick={() => setCount((c) => c + step)}>{count}</button>;\n}"],
    ["javascript", 'const msg = "line1\\nline2"; // literal escape stays literal\nconsole.log(msg);'],
    ["typescript", "type A = { url: string };\n\tconst a: A = { url: 'https://x.dev' };"],
  ];
  for (const [language, code] of cases) {
    const markup = renderToStaticMarkup(React.createElement(QuestionCodeBlock, { code, language }));
    const pre = markup.match(/<pre[^>]*class="([^"]*)"/)[1];
    for (const cls of ["whitespace-pre-wrap", "break-words", "overflow-x-auto"]) assert.ok(pre.includes(cls), `${cls} missing`);
    // Server HTML is the exact source: newlines, indentation, tabs and escapes intact.
    const inner = markup.match(/<code[^>]*>([\s\S]*?)<\/code>/)[1];
    assert.equal(decode(inner), code);
    // Highlighted HTML round-trips to the same source (Copy uses the raw prop anyway).
    assert.equal(decode(highlightCode(code, language)), code);
  }
});
