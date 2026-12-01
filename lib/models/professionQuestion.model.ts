import { Schema, Document, models, model } from "mongoose";
import type { StructuredQuestionFields } from "@/lib/interview/questionContent";
import { structuredQuestionSchemaFields } from "./structuredQuestionFields";

// Structured content (contentVersion 2) comes from StructuredQuestionFields: all optional, absent on legacy documents.
export interface IProfessionQuestion extends Document, StructuredQuestionFields {
  question: string; 
  answer: string; 
  description?: string; 
  codeExample?: string; 
  category: string; 
  level: string; 
  type: string; 
  createdBy: Schema.Types.ObjectId; 
  likes: number;
  createdAt: Date; 
  updatedAt: Date; 
}

const ProfessionQuestionSchema = new Schema<IProfessionQuestion>(
  {
    question: { type: String, required: true, index: true }, 
    answer: { type: String, required: true },
    description: { type: String },
    codeExample: { type: String }, 
    category: { type: String, required: true, index: true }, 
    level: { type: String, required: true, index: true },
    type: { type: String, required: true, index: true }, 
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    likes: { type: Number, default: 0 }, 

    // Optional structured content (v2), same paths as InterviewQuestion.
    // Additive only: no defaults, so existing documents are unchanged.
    ...structuredQuestionSchemaFields,
  },
  { timestamps: true } 
);

// Add indexes for frequently queried fields
ProfessionQuestionSchema.index({ category: 1, level: 1, type: 1 });
ProfessionQuestionSchema.index({ likes: -1 }); // For sorting by popularity
ProfessionQuestionSchema.index({ createdAt: -1 }); // For sorting by newest

const ProfessionQuestion =
  models?.ProfessionQuestion || model<IProfessionQuestion>("ProfessionQuestion", ProfessionQuestionSchema);

export default ProfessionQuestion;