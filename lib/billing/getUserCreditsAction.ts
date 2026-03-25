"use server";

import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { getUserCredits } from "./credits";

/**
 * Server action to get current user's credit information
 */
export async function getUserCreditsAction() {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view credits.",
        data: null,
      };
    }

    const credits = await getUserCredits(userMongoId);

    return {
      success: true,
      data: credits,
    };
  } catch (error) {
    console.error("Error getting user credits:", error);
    return {
      success: false,
      message: "Failed to fetch credits.",
      data: null,
    };
  }
}
