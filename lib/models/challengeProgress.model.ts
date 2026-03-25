import { Schema, Document, models, model } from "mongoose";

export interface ISolution {
  code: string; // User's submitted code
  language: string; // Programming language used
  timestamp: Date; // When the solution was submitted
  testsPassed: number; // Number of test cases passed
  testsTotal: number; // Total number of test cases
  executionTime?: number; // Execution time in milliseconds
  memoryUsed?: number; // Memory used in bytes
}

export interface IChallengeProgress extends Document {
  userId: Schema.Types.ObjectId; // Reference to User
  challengeId: string; // Challenge ID from constants
  status: "not_started" | "attempted" | "solved"; // Progress status
  solutions: ISolution[]; // Array of all solution attempts
  bestSolution?: {
    code: string;
    language: string;
    timestamp: Date;
    executionTime: number;
  }; // Best performing solution
  totalAttempts: number; // Total number of attempts
  firstAttemptedAt?: Date; // When first attempted
  solvedAt?: Date; // When first solved
  lastAttemptedAt: Date; // Most recent attempt
  hintsUsed: number[]; // Array of hint indices that were revealed
  notes?: string; // User's personal notes for this challenge
  createdAt: Date;
  updatedAt: Date;
}

const SolutionSchema = new Schema<ISolution>(
  {
    code: { type: String, required: true },
    language: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    testsPassed: { type: Number, required: true, min: 0 },
    testsTotal: { type: Number, required: true, min: 0 },
    executionTime: { type: Number, min: 0 },
    memoryUsed: { type: Number, min: 0 },
  },
  { _id: false } // Don't create _id for subdocuments
);

const ChallengeProgressSchema = new Schema<IChallengeProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    challengeId: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["not_started", "attempted", "solved"],
      default: "not_started",
    },
    solutions: {
      type: [SolutionSchema],
      default: [],
    },
    bestSolution: {
      code: { type: String },
      language: { type: String },
      timestamp: { type: Date },
      executionTime: { type: Number },
    },
    totalAttempts: {
      type: Number,
      default: 0,
      min: 0,
    },
    firstAttemptedAt: {
      type: Date,
    },
    solvedAt: {
      type: Date,
    },
    lastAttemptedAt: {
      type: Date,
      default: Date.now,
    },
    hintsUsed: {
      type: [Number],
      default: [],
    },
    notes: {
      type: String,
      maxlength: 2000,
    },
  },
  { timestamps: true }
);

// Compound index for efficient queries
ChallengeProgressSchema.index({ userId: 1, challengeId: 1 }, { unique: true });
ChallengeProgressSchema.index({ userId: 1, status: 1 });
ChallengeProgressSchema.index({ userId: 1, solvedAt: -1 });

const ChallengeProgress =
  models?.ChallengeProgress ||
  model<IChallengeProgress>("ChallengeProgress", ChallengeProgressSchema);

export default ChallengeProgress;
