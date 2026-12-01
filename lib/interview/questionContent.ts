/**
 * Structured interview-question content (contentVersion 2) and the rules that
 * turn a stored question — legacy or enhanced — into the sections a card shows.
 *
 * Keep this module dependency-free and free of path aliases: it is imported by
 * client components, server code (structured data) and the Node test runner
 * (scripts/tests/question-content.test.mjs).
 */

export const CODE_LANGUAGES = [
  "javascript",
  "typescript",
  "jsx",
  "tsx",
  "python",
  "java",
  "html",
  "css",
  "bash",
  "json",
  "sql",
  "text",
] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

export const REVIEW_STATUSES = ["draft", "in_review", "approved"] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

/** Current structured-content schema version. Absent on legacy documents (= v1). */
export const CURRENT_CONTENT_VERSION = 2;

export interface QuestionReference {
  title: string;
  url: string;
}

/** Optional fields added in contentVersion 2. All are optional on every document. */
export interface StructuredQuestionFields {
  quickAnswer?: string;
  detailedExplanation?: string;
  codeLanguage?: string;
  codeExplanation?: string;
  realWorldExample?: string;
  commonMistakes?: string[];
  followUpQuestions?: string[];
  tags?: string[];
  references?: QuestionReference[];
  contentVersion?: number;
  reviewStatus?: string;
}

/** Content-bearing keys. Anything listed here is answer content and must be redacted for locked viewers. */
export const ANSWER_CONTENT_KEYS = [
  "answer",
  "description",
  "codeExample",
  "quickAnswer",
  "detailedExplanation",
  "codeLanguage",
  "codeExplanation",
  "realWorldExample",
  "commonMistakes",
  "followUpQuestions",
  "references",
] as const;

export interface ContentSource extends StructuredQuestionFields {
  answer?: string;
  codeExample?: string;
  category?: string;
}

export interface ResolvedCode {
  source: string;
  language: CodeLanguage;
  label: string;
  explanation: string | null;
}

export interface ResolvedQuestionContent {
  /** "quick" when an explicit quickAnswer exists; otherwise the generic legacy "Answer" section. */
  answerVariant: "quick" | "legacy";
  primaryAnswer: string | null;
  explanation: string | null;
  code: ResolvedCode | null;
  realWorldExample: string | null;
  commonMistakes: string[];
  followUpQuestions: string[];
  references: QuestionReference[];
  tags: string[];
  hasAnyContent: boolean;
}

const LANGUAGE_LABELS: Record<CodeLanguage, string> = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  jsx: "JSX",
  tsx: "TSX",
  python: "Python",
  java: "Java",
  html: "HTML",
  css: "CSS",
  bash: "Shell",
  json: "JSON",
  sql: "SQL",
  text: "Text",
};

const CATEGORY_LANGUAGE: Record<string, CodeLanguage> = {
  javascript: "javascript",
  js: "javascript",
  node: "javascript",
  "node.js": "javascript",
  nodejs: "javascript",
  typescript: "typescript",
  react: "jsx",
  python: "python",
  java: "java",
  html: "html",
  css: "css",
  git: "bash",
};

export function isCodeLanguage(value: unknown): value is CodeLanguage {
  return typeof value === "string" && (CODE_LANGUAGES as readonly string[]).includes(value);
}

/**
 * Explicit codeLanguage wins; otherwise infer from the question category.
 * (Before this change every snippet was highlighted as JavaScript.)
 */
export function resolveCodeLanguage(codeLanguage?: string, category?: string): CodeLanguage {
  const explicit = codeLanguage?.trim().toLowerCase();
  if (isCodeLanguage(explicit)) return explicit;
  const inferred = category ? CATEGORY_LANGUAGE[category.trim().toLowerCase()] : undefined;
  return inferred ?? "text";
}

export function getCodeLanguageLabel(language: CodeLanguage): string {
  return LANGUAGE_LABELS[language];
}

function clean(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeForCompare(value: string): string {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

function isSameText(a: string, b: string): boolean {
  return normalizeForCompare(a) === normalizeForCompare(b);
}

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of value) {
    const text = clean(item);
    if (!text) continue;
    const key = normalizeForCompare(text);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(text);
  }
  return out;
}

export function isSafeHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function cleanReferences(value: unknown): QuestionReference[] {
  if (!Array.isArray(value)) return [];
  const out: QuestionReference[] = [];
  for (const ref of value) {
    if (!ref || typeof ref !== "object") continue;
    const title = clean((ref as QuestionReference).title);
    const url = clean((ref as QuestionReference).url);
    if (title && url && isSafeHttpUrl(url)) out.push({ title, url });
  }
  return out;
}

/**
 * Decide which sections a question renders, guaranteeing no text is shown twice.
 *
 * - quickAnswer present  -> "Quick Interview Answer" = quickAnswer;
 *                           "Detailed Explanation"   = detailedExplanation, else the legacy answer
 *                           (skipped when it repeats the quick answer).
 * - quickAnswer absent   -> generic "Answer" = legacy answer (legacy behaviour);
 *                           "Detailed Explanation" only when detailedExplanation is set and differs.
 */
export function resolveQuestionContent(q: ContentSource): ResolvedQuestionContent {
  const quick = clean(q.quickAnswer);
  const legacy = clean(q.answer);
  const detailed = clean(q.detailedExplanation);

  let answerVariant: "quick" | "legacy";
  let primaryAnswer: string | null;
  let explanation: string | null;

  if (quick) {
    answerVariant = "quick";
    primaryAnswer = quick;
    const candidate = detailed ?? legacy;
    explanation = candidate && !isSameText(candidate, quick) ? candidate : null;
  } else {
    answerVariant = "legacy";
    primaryAnswer = legacy ?? detailed;
    explanation =
      legacy && detailed && !isSameText(legacy, detailed) ? detailed : null;
  }

  const source = clean(q.codeExample);
  const code: ResolvedCode | null = source
    ? (() => {
        const language = resolveCodeLanguage(q.codeLanguage, q.category);
        return {
          source: q.codeExample!.replace(/^\n+|\s+$/g, ""),
          language,
          label: getCodeLanguageLabel(language),
          explanation: clean(q.codeExplanation),
        };
      })()
    : null;

  const realWorldExample = clean(q.realWorldExample);
  const commonMistakes = cleanList(q.commonMistakes);
  const followUpQuestions = cleanList(q.followUpQuestions);
  const references = cleanReferences(q.references);
  const tags = cleanList(q.tags);

  return {
    answerVariant,
    primaryAnswer,
    explanation,
    code,
    realWorldExample,
    commonMistakes,
    followUpQuestions,
    references,
    tags,
    hasAnyContent: Boolean(
      primaryAnswer ||
        explanation ||
        code ||
        realWorldExample ||
        commonMistakes.length ||
        followUpQuestions.length
    ),
  };
}

/** Where a card is rendered. Only affects headings/ordering, never which content is shown. */
export type QuestionContext = "language" | "role";

export interface QuestionSectionLabels {
  code: string;
  realWorld: string;
  /** Show the real-world section before the code section (scenario-style questions). */
  realWorldFirst: boolean;
}

/**
 * Display labels for a card's sections. Language-specific cards keep their
 * original labels; role-based cards use role-oriented wording, and
 * behavioral questions surface the scenario first because it is the core of
 * the answer (code, if any exists, is secondary).
 */
export function getSectionLabels(
  q: { type?: string },
  context: QuestionContext = "language"
): QuestionSectionLabels {
  const behavioral = q.type?.trim().toLowerCase() === "behavioral";
  if (context === "language") {
    return { code: "Code example", realWorld: "Real-world example", realWorldFirst: false };
  }
  return {
    code: "Practical code example",
    realWorld: behavioral ? "Example scenario" : "Real-world scenario",
    realWorldFirst: behavioral,
  };
}

/**
 * Text for FAQPage `acceptedAnswer`. Mirrors the first visible answer section
 * so structured data always matches what the page shows.
 */
export function getStructuredDataAnswer(q: ContentSource): string {
  return clean(q.quickAnswer) ?? clean(q.answer) ?? "";
}
