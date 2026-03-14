import { Schema, Document, models, model } from "mongoose";

export interface IInterviewQuestion extends Document {
  question: string; // The interview question
  answer: string; // The answer to the question
  description?: string; // Additional description or explanation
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