"use server";
import { revalidateTag } from "next/cache";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";
import { createQuestionAsAdmin } from "@/lib/admin/createQuestion";
import { ROLE_QUESTION_STATS_TAG } from "@/lib/data/seo-fetchers";
import { CreateInterviewParams } from "@/types";

/**
 * Create a role-based (profession) interview question (admin only).
 * The `createdBy` field in params is ignored; the creator is taken from the
 * verified admin session.
 */
export const createProfessionInterview = async (params: CreateInterviewParams) => {
  const result = await createQuestionAsAdmin(ProfessionQuestion, params);
  // Role availability/counts (homepage + /interview/by-profession) refresh now, not in up to an hour.
  if (result.success) revalidateTag(ROLE_QUESTION_STATS_TAG);
  return result;
};
