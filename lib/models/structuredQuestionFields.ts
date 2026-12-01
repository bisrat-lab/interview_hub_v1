import { Schema, type SchemaDefinition } from "mongoose";
import {
  CODE_LANGUAGES,
  REVIEW_STATUSES,
  type QuestionReference,
} from "@/lib/interview/questionContent";

/**
 * Optional structured-content (contentVersion 2) paths shared by
 * InterviewQuestion and ProfessionQuestion, so both collections accept the
 * same fields through the shared admin write path (lib/admin/createQuestion.ts).
 *
 * No defaults anywhere: legacy documents must stay byte-identical when
 * loaded and saved. Arrays use `default: undefined` because Mongoose would
 * otherwise write `[]` into every document it saves.
 */
const ReferenceSchema = new Schema<QuestionReference>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    url: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { _id: false }
);

export const structuredQuestionSchemaFields: SchemaDefinition = {
  quickAnswer: { type: String },
  detailedExplanation: { type: String },
  codeLanguage: { type: String, enum: CODE_LANGUAGES },
  codeExplanation: { type: String },
  realWorldExample: { type: String },
  commonMistakes: { type: [String], default: undefined },
  followUpQuestions: { type: [String], default: undefined },
  tags: { type: [String], default: undefined },
  references: { type: [ReferenceSchema], default: undefined },
  contentVersion: { type: Number, min: 1 },
  reviewStatus: { type: String, enum: REVIEW_STATUSES },
};
