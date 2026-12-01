"use server";
import { revalidateTag } from "next/cache";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import { createQuestionAsAdmin } from "@/lib/admin/createQuestion";
import { LANGUAGE_QUESTION_COUNTS_TAG } from "@/lib/data/seo-fetchers";
import { CreateInterviewParams } from "@/types";

/**
 * Create a language-specific interview question (admin only).
 * The `createdBy` field in params is ignored; the creator is taken from the
 * verified admin session.
 */
export const createInterview = async (params: CreateInterviewParams) => {
  const result = await createQuestionAsAdmin(InterviewQuestion, params);
  // Homepage technology availability refreshes now, not in up to an hour.
  if (result.success) revalidateTag(LANGUAGE_QUESTION_COUNTS_TAG);
  return result;
};
