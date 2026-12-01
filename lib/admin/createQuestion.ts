import "server-only";

import mongoose, { type Model } from "mongoose";
import { z } from "zod";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import {
  escapeRegExp,
  FORBIDDEN_RESULT,
  getAuthorizedAdmin,
} from "@/lib/auth/guards";
import {
  questionSchema,
  refineStructuredQuestion,
  structuredQuestionFieldsSchema,
} from "@/lib/validations";

/**
 * Server-side schema for admin-created questions. Reuses the form schema and
 * adds the optional description and the optional structured (v2) fields.
 * Unknown keys (e.g. likes, createdBy, _id) are stripped, preventing mass
 * assignment.
 */
const adminQuestionInputSchema = questionSchema
  .extend({
    question: questionSchema.shape.question.max(1000),
    answer: questionSchema.shape.answer.max(20000),
    description: z.string().trim().max(5000).optional(),
    codeExample: z.string().trim().max(20000).optional(),
  })
  .merge(structuredQuestionFieldsSchema)
  .superRefine(refineStructuredQuestion);

export type AdminQuestionResult =
  | { success: true; message: string; data: { id: string } }
  | { success: false; message: string };

/**
 * Create an interview question as the signed-in administrator.
 * `createdBy` is always taken from the verified session, never from input.
 */
export async function createQuestionAsAdmin(
  QuestionModel: Model<any>,
  input: unknown
): Promise<AdminQuestionResult> {
  const admin = await getAuthorizedAdmin();
  if (!admin) return FORBIDDEN_RESULT;

  if (!admin.userMongoId || !mongoose.Types.ObjectId.isValid(admin.userMongoId)) {
    return {
      success: false,
      message: "Your account is not fully set up. Please sign out and sign in again.",
    };
  }

  const parsed = adminQuestionInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid question data.",
    };
  }

  try {
    await connectToDatabase();

    const existingQuestion = await QuestionModel.findOne({
      question: { $regex: new RegExp(`^${escapeRegExp(parsed.data.question)}$`, "i") },
    }).lean();

    if (existingQuestion) {
      return {
        success: false,
        message: "This question already exists in the database.",
      };
    }

    const newQuestion = await QuestionModel.create({
      ...parsed.data,
      createdBy: new mongoose.Types.ObjectId(admin.userMongoId),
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
      message: "Failed to create question. Please try again.",
    };
  }
}
