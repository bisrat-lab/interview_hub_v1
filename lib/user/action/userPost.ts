"use server";

import UserQuestion from "@/lib/models/userQuestion.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import { CreateUserInterviewParams } from "@/types";

import mongoose from "mongoose";

 
export const createUserInterview = async (params: CreateUserInterviewParams) => {
    try {
      // Connect to the database
      await connectToDatabase();

      // Check if a question with the same content already exists
      const existingQuestion = await UserQuestion.findOne({
        question: { $regex: new RegExp(`^${params.question}$`, "i") },
      });
  

    if (existingQuestion) {
        // If a duplicate question is found, return an error response
        return {
          success: false,
          message: "This question already exists in the database.",
        };
      }

      // Create a new interview question document
      const newQuestion = new UserQuestion({
        ...params,
        createdBy: new mongoose.Types.ObjectId(params.createdBy), // Convert string to ObjectId
      });
  
      // Save the document to the database
      await newQuestion.save();
  
      // Return success response
      return {
        success: true,
        message: "Question created successfully!",
        data: { id: newQuestion._id.toString() }, // Return the ID of the created question
      };
    } catch (error) {
      console.error("Error creating question:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "An unknown error occurred.",
      };
    }
  };


  export const fetchCurrentUserQuestions = async (userId: any) => {
    try {
      await connectToDatabase();
      const questions = await UserQuestion.find({ createdBy: userId })
        .sort({ createdAt: -1 }) // Sort by most recent
        .lean(); // Convert to plain JavaScript objects
  
      // Calculate total reward points
      const totalPoints = questions.reduce((sum, question) => {
        return question.status === "Approved" ? sum + 10 : sum;
      }, 0);
  
      return { questions, totalPoints };
    } catch (error) {
      console.error("Error fetching user questions:", error);
      return { questions: [], totalPoints: 0 };
    }
  };