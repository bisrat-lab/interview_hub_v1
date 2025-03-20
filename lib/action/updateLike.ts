"use server";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import { auth } from "@clerk/nextjs/server";
import User from "../models/user.model";
import ProfessionQuestion from "../models/professionQuestion.model";



export const updateLike = async (questionId: string) => {
  try {
    await connectToDatabase();

    // Get the current user
    const { userId } = await auth()
    if (!userId) {
      throw new Error("User not authenticated");
    }

    // Find the user
    const user = await User.findOne({ clerkId: userId });
    if (!user) {
      throw new Error("User not found");
    }

    // Find the question
    const question = await InterviewQuestion.findById(questionId);
    if (!question) {
      throw new Error("Question not found");
    }

    // Check if the user has already liked the question
    const hasLiked = user.favorites.includes(questionId);

    if (hasLiked) {
      // Unlike the question
      await User.findByIdAndUpdate(user._id, {
        $pull: { favorites: questionId },
      });
      await InterviewQuestion.findByIdAndUpdate(questionId, {
        $inc: { likes: -1 },
      });
    } else {
      // Like the question
      await User.findByIdAndUpdate(user._id, {
        $push: { favorites: questionId },
      });
      await InterviewQuestion.findByIdAndUpdate(questionId, {
        $inc: { likes: 1 },
      });
    }

    // Fetch the updated question to get the new like count
    const updatedQuestion = await InterviewQuestion.findById(questionId);
    return {
      success: true,
      likes: updatedQuestion.likes,
      hasLiked: !hasLiked, // Return the new like status
    };
  } catch (error) {
    console.error("Error updating like:", error);
    throw error;
  }
};


export const updateRoleLike = async (questionId: string) => {
  try {
    await connectToDatabase();

    // Get the current user
    const { userId } = await auth()
    if (!userId) {
      throw new Error("User not authenticated");
    }

    // Find the user
    const user = await User.findOne({ clerkId: userId });
    if (!user) {
      throw new Error("User not found");
    }

    // Find the question
    const question = await ProfessionQuestion.findById(questionId);
    if (!question) {
      throw new Error("Question not found");
    }

    // Check if the user has already liked the question
    const hasLiked = user.favorites.includes(questionId);

    if (hasLiked) {
      // Unlike the question
      await User.findByIdAndUpdate(user._id, {
        $pull: { favorites: questionId },
      });
      await ProfessionQuestion.findByIdAndUpdate(questionId, {
        $inc: { likes: -1 },
      });
    } else {
      // Like the question
      await User.findByIdAndUpdate(user._id, {
        $push: { favorites: questionId },
      });
      await ProfessionQuestion.findByIdAndUpdate(questionId, {
        $inc: { likes: 1 },
      });
    }

    // Fetch the updated question to get the new like count
    const updatedQuestion = await ProfessionQuestion.findById(questionId);
    return {
      success: true,
      likes: updatedQuestion.likes,
      hasLiked: !hasLiked, // Return the new like status
    };
  } catch (error) {
    console.error("Error updating like:", error);
    throw error;
  }
};