import { Schema, Document, models, model } from "mongoose";

export interface IUserQuestion extends Document {
  question: string;
  answer?: string;
  description?: string;
  codeExample?: string;
  category: string;
  level: string;
  type: string;
  company?: string;
  createdBy: Schema.Types.ObjectId;
  likes: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserQuestionSchema = new Schema<IUserQuestion>(
  {
    question: { type: String, required: true, index: true },
    answer: { type: String },
    description: { type: String },
    codeExample: { type: String },
    category: { type: String, required: true, index: true },
    level: { type: String, required: true, index: true },
    type: { type: String, index: true },
    company: { type: String },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    likes: { type: Number, default: 0 },
    status: {
      type: String,
      required: true,
      enum: ["Pending", "Approved", "Rejected", "available"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

UserQuestionSchema.index({ category: 1, level: 1, type: 1 });

const UserQuestion =
  models?.UserQuestion ||
  model<IUserQuestion>("UserQuestion", UserQuestionSchema);

export default UserQuestion;
