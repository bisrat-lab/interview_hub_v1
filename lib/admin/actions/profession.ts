"use server";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";
import { createQuestionAsAdmin } from "@/lib/admin/createQuestion";
import { CreateInterviewParams } from "@/types";

/**
 * Create a role-based (profession) interview question (admin only).
 * The `createdBy` field in params is ignored; the creator is taken from the
 * verified admin session.
 */
export const createProfessionInterview = async (params: CreateInterviewParams) => {
  return createQuestionAsAdmin(ProfessionQuestion, params);
};
