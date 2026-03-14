
import { Schema, Document, models, model } from "mongoose";

export interface IUser extends Document {
  clerkId: string; // Unique ID from Clerk
  email: string; // User's email
  photo?: string; // Profile photo URL
  firstName?: string; // User's first name
  lastName?: string; // User's last name
  username?: string; // User's username
  role: "admin" | "user"; // User's role (admin or user)
  favorites: Schema.Types.ObjectId[]; // Array of favorite interview questions
  createdAt: Date; // Timestamp when the user was created
  updatedAt: Date; // Timestamp when the user was last updated
}

const UserSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true }, // Unique ID from Clerk
    email: { type: String, required: true, unique: true }, // User's email
    photo: { type: String }, // Profile photo URL
    firstName: { type: String }, // User's first name
    lastName: { type: String }, // User's last name
    username: { type: String }, // User's username
    role: { 
      type: String, 
      enum: ["admin", "user"], 
      default: "user" // Default role is 'user'
    }, // User's role (admin or user)
    favorites: [
      {
        type: Schema.Types.ObjectId,
        ref: "InterviewQuestion", // Reference to the InterviewQuestion model
      },
    ], // Array of favorite interview questions
  },
  { timestamps: true } // Automatically add `createdAt` and `updatedAt` fields
);

// Note: clerkId and email already have unique indexes via "unique: true" in schema definition
// No need for explicit index declarations to avoid duplicate index warnings

const User = models?.User || model<IUser>("User", UserSchema);

export default User;
