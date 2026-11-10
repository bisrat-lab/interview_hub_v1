"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import UserQuestion from "@/lib/models/userQuestion.model";
import { revalidatePath } from "next/cache";
import { FORBIDDEN_RESULT, getAuthorizedAdmin, isValidObjectId } from "@/lib/auth/guards";

const MODERATION_STATUSES = ["Pending", "Approved", "Rejected"] as const;
type ModerationStatus = (typeof MODERATION_STATUSES)[number];

function isModerationStatus(value: unknown): value is ModerationStatus {
  return typeof value === "string" && (MODERATION_STATUSES as readonly string[]).includes(value);
}

// Delete a user post (admin only)
export const deleteUserPost = async (postId: string) => {
  if (!(await getAuthorizedAdmin())) return FORBIDDEN_RESULT;
  if (!isValidObjectId(postId)) return { success: false, message: "Invalid post ID." };

  try {
    await connectToDatabase();

    const deletedPost = await UserQuestion.findByIdAndDelete(postId);

    if (!deletedPost) {
      return { success: false, message: "Post not found." };
    }

    revalidatePath("/admin/post");

    return { success: true, message: "Post deleted successfully!" };
  } catch (error) {
    console.error("Error deleting post:", error);
    return { success: false, message: "Failed to delete post." };
  }
};

// Update the moderation status of a user post (admin only)
export const updateStatus = async (postId: string, newStatus: ModerationStatus) => {
  if (!(await getAuthorizedAdmin())) return FORBIDDEN_RESULT;
  if (!isValidObjectId(postId)) return { success: false, message: "Invalid post ID." };
  if (!isModerationStatus(newStatus)) return { success: false, message: "Invalid status." };

  try {
    await connectToDatabase();

    const updatedPost = await UserQuestion.findByIdAndUpdate(
      postId,
      { status: newStatus },
      { new: true }
    );

    if (!updatedPost) {
      return { success: false, message: "Post not found." };
    }

    revalidatePath("/admin/post");

    return { success: true, message: "Post status updated successfully!" };
  } catch (error) {
    console.error("Error updating post status:", error);
    return { success: false, message: "Failed to update post status." };
  }
};
