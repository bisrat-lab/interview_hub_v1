import User from "../models/user.model";
import { connectToDatabase } from '../mongoDb/mongoose';


interface UserData {
    id: string;
    first_name: string | null; // Allow null
    last_name: string | null; // Allow null
    image_url: string | null; // Allow null
    email_addresses: { email_address: string }[];
    username: string | null; // Allow null
    role : 'admin' | 'user'
  }

  export const createOrUpdateUser = async (userData: UserData) => {
    const { id, first_name, last_name, image_url, email_addresses, username, role } = userData;
  
    try {
      await connectToDatabase(); // Ensure database connection
  
      // Find the user by `clerkId` and update or create if not found
      const user = await User.findOneAndUpdate(
        { clerkId: id }, // Filter by `clerkId`
        {
          $set: {
            firstName: first_name,
            lastName: last_name,
            photo: image_url,
            email: email_addresses[0].email_address, // Use the first email address
            username,
            role : role || "user",
          },
        },
        { new: true, upsert: true } // Return the updated document, or create if it doesn't exist
      );
  
      return user; // Return the updated or created user
    } catch (error) {
      console.error("Error creating or updating user:", error);
      throw new Error("Failed to create or update user"); // Throw error for better error handling
    }
  };


  export const deleteUser = async (id: string | any) => {
    try {
      await connectToDatabase(); // Ensure database connection
  
      // Find and delete the user by `clerkId`
      const deletedUser = await User.findOneAndDelete({ clerkId: id });
  
      if (!deletedUser) {
        throw new Error("User not found"); // Throw error if user doesn't exist
      }
  
      return deletedUser; // Return the deleted user
    } catch (error) {
      console.error("Error deleting user:", error);
      throw new Error("Failed to delete user"); // Throw error for better error handling
    }
  };