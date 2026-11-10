"use server";

import UserQuestion from "@/lib/models/userQuestion.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import { CreateUserInterviewParams } from "@/types";
import { userQuestionSchema } from "@/lib/validations";
import { z } from "zod";
import { escapeRegExp, getAuthorizedUser, UNAUTHENTICATED_RESULT } from "@/lib/auth/guards";

import mongoose from "mongoose";

/**
 * Server-side schema for user submissions. Unknown keys (status, likes,
 * createdBy, _id, ...) are stripped so callers cannot self-approve posts or
 * spoof the author.
 */
const userSubmissionSchema = userQuestionSchema.extend({
  question: userQuestionSchema.shape.question.max(1000),
  answer: z.string().trim().max(20000).optional(),
  description: z.string().trim().max(5000).optional(),
  codeExample: z.string().trim().max(20000).optional(),
  company: z.string().trim().max(200).optional(),
});

/**
 * Submit an interview question for moderation (signed-in users).
 * `createdBy` and `status` in params are ignored: the author comes from the
 * verified session and new submissions always start as "Pending".
 */
export const createUserInterview = async (params: CreateUserInterviewParams) => {
  const user = await getAuthorizedUser();
  if (!user) return UNAUTHENTICATED_RESULT;

  if (!user.userMongoId || !mongoose.Types.ObjectId.isValid(user.userMongoId)) {
    return {
      success: false,
      message: "Your account is not fully set up. Please sign out and sign in again.",
    };
  }

  const parsed = userSubmissionSchema.safeParse(params);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid question data.",
    };
  }

  try {
    await connectToDatabase();

    const existingQuestion = await UserQuestion.findOne({
      question: { $regex: new RegExp(`^${escapeRegExp(parsed.data.question)}$`, "i") },
    }).lean();

    if (existingQuestion) {
      return {
        success: false,
        message: "This question already exists in the database.",
      };
    }

    const newQuestion = await UserQuestion.create({
      ...parsed.data,
      status: "Pending",
      createdBy: new mongoose.Types.ObjectId(user.userMongoId),
    });

    return {
      success: true,
      message: "Question created successfully!",
      data: { id: String(newQuestion._id) },
    };
  } catch (error) {
    console.error("Error creating question:", error);
    return {
      success: false,
      message: "Failed to submit question. Please try again.",
    };
  }
};

/**
 * Fetch the signed-in user's own submissions. The user is resolved from the
 * verified session; callers cannot request another user's posts.
 */
export const fetchCurrentUserQuestions = async () => {
  const user = await getAuthorizedUser();
  if (!user?.userMongoId || !mongoose.Types.ObjectId.isValid(user.userMongoId)) {
    return { questions: [], totalPoints: 0 };
  }

  try {
    await connectToDatabase();
    const questions = await UserQuestion.find({ createdBy: user.userMongoId })
      .sort({ createdAt: -1 })
      .lean();

    const totalPoints = questions.reduce((sum, question) => {
      return question.status === "Approved" ? sum + 10 : sum;
    }, 0);

    return { questions, totalPoints };
  } catch (error) {
    console.error("Error fetching user questions:", error);
    return { questions: [], totalPoints: 0 };
  }
};
