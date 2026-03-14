"use server";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import { auth } from "@clerk/nextjs/server";
import User from "../models/user.model";
import ProfessionQuestion from "../models/professionQuestion.model";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";

export const updateLike = async (questionId: string) => {
  const session = await mongoose.startSession();

  try {
    await connectToDatabase();
    session.startTransaction();

    // Get the current user
    const { userId } = await auth();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    // Find the user
    const user = await User.findOne({ clerkId: userId }).session(session);
    if (!user) {
      throw new Error("User not found");
    }

    // Check if the user has already liked the question
    const hasLiked = user.favorites.includes(questionId);
    const likeIncrement = hasLiked ? -1 : 1;

    // Update both user and question in a transaction
    const [updatedUser, updatedQuestion] = await Promise.all([
      User.findByIdAndUpdate(
        user._id,
        hasLiked
          ? { $pull: { favorites: questionId } }
          : { $addToSet: { favorites: questionId } },
        { session, new: true }
      ),
      InterviewQuestion.findByIdAndUpdate(
        questionId,
        { $inc: { likes: likeIncrement } },
        { session, new: true }
      ),
    ]);

    if (!updatedQuestion) {
      throw new Error("Question not found");
    }

    await session.commitTransaction();

    // Revalidate the interview pages to reflect the updated like count
    revalidatePath("/interview/language-specific/[category]", "page");

    return {
      success: true,
      likes: updatedQuestion.likes,
      hasLiked: !hasLiked,
    };
  } catch (error) {
    await session.abortTransaction();
    console.error("Error updating like:", error);
    throw error;
  } finally {
    session.endSession();
  }
};

export const updateRoleLike = async (questionId: string) => {
  const session = await mongoose.startSession();

  try {
    await connectToDatabase();
    session.startTransaction();

    // Get the current user
    const { userId } = await auth();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    // Find the user
    const user = await User.findOne({ clerkId: userId }).session(session);
    if (!user) {
      throw new Error("User not found");
    }

    // Check if the user has already liked the question
    const hasLiked = user.favorites.includes(questionId);
    const likeIncrement = hasLiked ? -1 : 1;

    // Update both user and question in a transaction
    const [updatedUser, updatedQuestion] = await Promise.all([
      User.findByIdAndUpdate(
        user._id,
        hasLiked
          ? { $pull: { favorites: questionId } }
          : { $addToSet: { favorites: questionId } },
        { session, new: true }
      ),
      ProfessionQuestion.findByIdAndUpdate(
        questionId,
        { $inc: { likes: likeIncrement } },
        { session, new: true }
      ),
    ]);

    if (!updatedQuestion) {
      throw new Error("Question not found");
    }

    await session.commitTransaction();

    // Revalidate the profession pages to reflect the updated like count
    revalidatePath("/interview/by-profession/[role]", "page");

    return {
      success: true,
      likes: updatedQuestion.likes,
      hasLiked: !hasLiked,
    };
  } catch (error) {
    await session.abortTransaction();
    console.error("Error updating like:", error);
    throw error;
  } finally {
    session.endSession();
  }
};