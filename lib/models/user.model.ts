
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
  defaultResumeId?: Schema.Types.ObjectId; // Reference to user's default resume
  preferredJobRole?: string; // User's preferred/current job role for pre-filling
  yearsOfExperience?: number; // User's years of experience for pre-filling
  // Billing & Subscription fields
  credits: number; // Total credits available (purchased + subscription)
  purchasedCredits: number; // One-time purchased credits (never expire)
  subscriptionCredits: number; // Credits from active subscription (reset monthly)
  stripeCustomerId?: string; // Stripe customer ID
  stripeSubscriptionId?: string; // Stripe subscription ID
  subscriptionTier: "free" | "basic" | "pro"; // Current subscription tier
  subscriptionStatus: "active" | "canceled" | "past_due" | "inactive"; // Subscription status
  subscriptionRenewsAt?: Date; // Next renewal date for subscription credits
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
    defaultResumeId: {
      type: Schema.Types.ObjectId,
      ref: "Resume", // Reference to the Resume model
      default: null,
    }, // User's default resume for AI Job Prep
    preferredJobRole: {
      type: String,
      trim: true,
      default: null,
    }, // User's preferred job role for pre-filling forms
    yearsOfExperience: {
      type: Number,
      min: 0,
      max: 50,
      default: null,
    }, // User's years of experience for pre-filling forms
    // Billing & Subscription fields
    credits: {
      type: Number,
      default: 5, // Free tier starts with 5 credits
      min: 0,
    }, // Total credits available
    purchasedCredits: {
      type: Number,
      default: 0,
      min: 0,
    }, // One-time purchased credits (never expire)
    subscriptionCredits: {
      type: Number,
      default: 5, // Free tier gets 5 credits
      min: 0,
    }, // Credits from subscription (reset monthly)
    stripeCustomerId: {
      type: String,
      default: null,
    }, // Stripe customer ID
    stripeSubscriptionId: {
      type: String,
      default: null,
    }, // Active Stripe subscription ID
    subscriptionTier: {
      type: String,
      enum: ["free", "basic", "pro"],
      default: "free",
    }, // Current subscription tier
    subscriptionStatus: {
      type: String,
      enum: ["active", "canceled", "past_due", "inactive"],
      default: "active", // Free tier is "active"
    }, // Subscription status
    subscriptionRenewsAt: {
      type: Date,
      default: null,
    }, // Next renewal date
  },
  { timestamps: true } // Automatically add `createdAt` and `updatedAt` fields
);

// Note: clerkId and email already have unique indexes via "unique: true" in schema definition
// No need for explicit index declarations to avoid duplicate index warnings

const User = models?.User || model<IUser>("User", UserSchema);

export default User;
