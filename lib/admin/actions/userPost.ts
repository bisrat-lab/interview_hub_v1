"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import UserQuestion from "@/lib/models/userQuestion.model";
import { revalidatePath } from "next/cache";

// Delete a user post
export const deleteUserPost = async (postId: string) => {
  try {
    await connectToDatabase();

    // Find and delete the post
    const deletedPost = await UserQuestion.findByIdAndDelete(postId);

    if (!deletedPost) {
      throw new Error("Post not found");
    }

    // Revalidate the path to refresh the UI
    revalidatePath("/admin/post");

    return { success: true, message: "Post deleted successfully!" };
  } catch (error) {
    console.error("Error deleting post:", error);
    return { success: false, message: "Failed to delete post." };
  }
};

// Update the status of a user post
export const updateStatus = async (postId: string, newStatus: "Pending" | "Approved" | "Rejected") => {
  try {
    await connectToDatabase();

    // Find and update the post status
    const updatedPost = await UserQuestion.findByIdAndUpdate(
      postId,
      { status: newStatus },
      { new: true }
    );

    if (!updatedPost) {
      throw new Error("Post not found");
    }

    // Revalidate the path to refresh the UI
    revalidatePath("/admin/post");

    return { success: true, message: "Post status updated successfully!" };
  } catch (error) {
    console.error("Error updating post status:", error);
    return { success: false, message: "Failed to update post status." };
  }
};