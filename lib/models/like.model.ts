import { Schema, Document, models, model } from "mongoose";

export interface ILike extends Document {
  user: Schema.Types.ObjectId; // User who liked the question
  question: Schema.Types.ObjectId; // Question that was liked
  createdAt: Date; // Timestamp when the like was created
}

const LikeSchema = new Schema<ILike>(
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
  },
  { timestamps: true } // Automatically add `createdAt` and `updatedAt` fields
);

const Like = models?.Like || model<ILike>("Like", LikeSchema);

export default Like;