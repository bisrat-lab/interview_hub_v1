import { Schema, Document, models, model } from "mongoose";

export interface IComment extends Document {
  user: Schema.Types.ObjectId; // User who commented
  question: Schema.Types.ObjectId; // Question that was commented on
  text: string; // Comment text
  createdAt: Date; // Timestamp when the comment was created
}

const CommentSchema = new Schema<IComment>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User", // Reference to the User model
      required: true,
    },
    question: {
      type: Schema.Types.ObjectId,
      ref: "InterviewQuestion", // Reference to the InterviewQuestion model
      required: true,
    },
    text: { type: String, required: true }, // Comment text
  },
  { timestamps: true } // Automatically add `createdAt` and `updatedAt` fields
);

const Comment = models?.Comment || model<IComment>("Comment", CommentSchema);

export default Comment;