import { Schema, Document, models, model } from "mongoose";
import type { StructuredQuestionFields } from "@/lib/interview/questionContent";
import { structuredQuestionSchemaFields } from "./structuredQuestionFields";

// Structured content (contentVersion 2) comes from StructuredQuestionFields: all optional, absent on legacy documents.
export interface IInterviewQuestion extends Document, StructuredQuestionFields {
  question: string; // The interview question
  answer: string; // The answer to the question (legacy + canonical long-form answer)
  description?: string; // Editorial note about the question (not rendered)
  codeExample?: string; // Code example to demonstrate the answer
  category: string; // Category (e.g., JavaScript, HTML, CSS)
  level: string; // Difficulty level (e.g., Easy, Medium, Hard)
  type: string; // Type (e.g., Technical, Behavioral)
  createdBy: Schema.Types.ObjectId; // User who created the question
  likes: number; // Number of likes
  createdAt: Date; // Timestamp when the question was created
  updatedAt: Date; // Timestamp when the question was last updated
}

const InterviewQuestionSchema = new Schema<IInterviewQuestion>(
  {
    question: { type: String, required: true, index: true }, // Indexed for faster search
    answer: { type: String, required: true },
    description: { type: String },
    codeExample: { type: String }, // New field for code examples
    category: { type: String, required: true, index: true }, // Indexed for faster filtering
    level: { type: String, required: true, index: true }, // Indexed for faster filtering
    type: { type: String, required: true, index: true }, // Indexed for faster filtering
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User", // Reference to the User model
      required: true,
    },
    likes: { type: Number, default: 0 }, // Number of likes (default: 0)

    // Structured content (v2), shared with ProfessionQuestion.
    ...structuredQuestionSchemaFields,
  },
  { timestamps: true } // Automatically add `createdAt` and `updatedAt` fields
);

// Add indexes for frequently queried fields
InterviewQuestionSchema.index({ category: 1, level: 1, type: 1 });
InterviewQuestionSchema.index({ likes: -1 }); // For sorting by popularity
InterviewQuestionSchema.index({ createdAt: -1 }); // For sorting by newest

const InterviewQuestion =
  models?.InterviewQuestion || model<IInterviewQuestion>("InterviewQuestion", InterviewQuestionSchema);

export default InterviewQuestion;
