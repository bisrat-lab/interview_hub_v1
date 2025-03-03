"use server";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import { CreateInterviewParams } from "@/types";
import mongoose from "mongoose";

 
export const createProfessionInterview = async (params: CreateInterviewParams) => {
    try {
      // Connect to the database
      await connectToDatabase();

      // Check if a question with the same content already exists
      const existingQuestion = await ProfessionQuestion.findOne({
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
      const newQuestion = new ProfessionQuestion({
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