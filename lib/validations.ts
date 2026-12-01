import { z } from "zod";
import {
  CODE_LANGUAGES,
  CURRENT_CONTENT_VERSION,
  REVIEW_STATUSES,
} from "@/lib/interview/questionContent";

// ---------------------------------------------------------------------------
// Structured question content (contentVersion 2)
// Every field is optional. Blank strings / empty lists are normalised to
// `undefined` so they are never persisted.
// ---------------------------------------------------------------------------

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const optionalList = (maxItems: number, maxItemLength: number) =>
  z
    .array(z.string().trim().min(1).max(maxItemLength))
    .max(maxItems)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined));

export const structuredQuestionFieldsSchema = z.object({
  quickAnswer: optionalText(1200),
  detailedExplanation: optionalText(20000),
  codeLanguage: z.enum(CODE_LANGUAGES).optional(),
  codeExplanation: optionalText(4000),
  realWorldExample: optionalText(4000),
  commonMistakes: optionalList(10, 600),
  followUpQuestions: optionalList(10, 400),
  tags: z
    .array(z.string().trim().toLowerCase().min(1).max(40).regex(/^[a-z0-9][a-z0-9.+# -]*$/, "Invalid tag."))
    .max(12)
    .optional()
    .transform((v) => (v && v.length > 0 ? Array.from(new Set(v)) : undefined)),
  references: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(200),
        url: z
          .string()
          .trim()
          .url()
          .max(2000)
          .refine((u) => /^https?:\/\//i.test(u), "References must be http(s) URLs."),
      })
    )
    .max(10)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  contentVersion: z.number().int().min(1).max(CURRENT_CONTENT_VERSION).optional(),
  reviewStatus: z.enum(REVIEW_STATUSES).optional(),
});

export type StructuredQuestionFieldsInput = z.input<typeof structuredQuestionFieldsSchema>;

/**
 * Cross-field rules for structured content, shared by every write path
 * (admin create today; migration validator and future edit form).
 */
export function refineStructuredQuestion(
  data: {
    answer?: string;
    codeExample?: string;
    quickAnswer?: string;
    detailedExplanation?: string;
    codeExplanation?: string;
    codeLanguage?: string;
  },
  ctx: z.RefinementCtx
) {
  const norm = (s?: string) => (s ?? "").replace(/\s+/g, " ").trim().toLowerCase();
  if (data.quickAnswer && norm(data.quickAnswer) === norm(data.answer)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["quickAnswer"],
      message: "Quick answer must not repeat the full answer.",
    });
  }
  if (data.detailedExplanation && norm(data.detailedExplanation) === norm(data.quickAnswer)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["detailedExplanation"],
      message: "Detailed explanation must not repeat the quick answer.",
    });
  }
  if ((data.codeExplanation || data.codeLanguage) && !data.codeExample?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["codeExample"],
      message: "Code language/explanation require a code example.",
    });
  }
}

export const questionSchema = z.object({
  question: z.string().trim().min(10, "Question must be at least 10 characters long."),
  answer: z.string().trim().min(10, "Answer must be at least 10 characters long."),
  category: z.string().trim().min(1, "Category is required."),
  level: z.string().trim().min(1, "Level is required."),
  type: z.string().trim().min(1, "Type is required."),
  interview: z.string().trim().min(1, "Interview Type is required."),
  codeExample: z.string().trim().optional(),
});



export const userQuestionSchema = z.object({
  question: z.string().trim().min(10, "Question must be at least 10 characters long."),
  answer: z.string().trim().optional(),
  category: z.string().trim().min(1, "Category is required."),
  level: z.string().trim().min(1, "Level is required."),
  type: z.string().trim().min(1, "Type is required."),
  interview: z.string().trim().min(1, "Interview Type is required."),
  codeExample: z.string().trim().optional(),
  company: z.string().trim().optional(),
});

export const blogSchema = z.object({
  title: z.string().trim().min(10, "Question must be at least 10 characters long."),
  category: z.string().trim().min(1, "Category is required."),
  image: z.any().optional(),

});

export const jobPrepSchema = z.object({
  jobDescription: z
    .string()
    .trim()
    .min(50, "Job description must be at least 50 characters long."),
  resumeText: z
    .string()
    .trim()
    .optional(),
  jobRole: z
    .string()
    .trim()
    .optional(),
  yearsOfExperience: z
    .number()
    .int()
    .min(0, "Years of experience must be 0 or greater.")
    .max(50, "Years of experience must be 50 or less.")
    .optional()
    .or(z.string().transform((val) => (val === "" ? undefined : parseInt(val, 10)))),
});