"use server";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import { createQuestionAsAdmin } from "@/lib/admin/createQuestion";
import { CreateInterviewParams } from "@/types";

/**
 * Create a language-specific interview question (admin only).
 * The `createdBy` field in params is ignored; the creator is taken from the
 * verified admin session.
 */
export const createInterview = async (params: CreateInterviewParams) => {
  return createQuestionAsAdmin(InterviewQuestion, params);
};
