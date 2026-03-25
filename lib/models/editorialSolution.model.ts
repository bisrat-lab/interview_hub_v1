import { Schema, Document, models, model } from "mongoose";

export interface IAlternativeApproach {
  title: string; // Name of the alternative approach
  description: string; // Brief description
  timeComplexity: string; // Big O time complexity
  spaceComplexity: string; // Big O space complexity
  whenToUse?: string; // When this approach is better
}

export interface IEditorialSolution extends Document {
  challengeId: string; // Challenge ID from constants
  language: string; // Programming language (JavaScript, Python, etc.)
  code: string; // The complete solution code
  explanation: string; // Detailed step-by-step explanation
  timeComplexity: string; // Big O time complexity (e.g., "O(n)")
  spaceComplexity: string; // Big O space complexity (e.g., "O(1)")
  approach: string; // High-level approach description
  keyInsights: string[]; // Important insights and patterns
  isPrimary: boolean; // Whether this is the recommended solution
  alternatives: IAlternativeApproach[]; // Alternative solution approaches
  relatedTopics: string[]; // Related topics (e.g., "Two Pointers", "Dynamic Programming")
  relatedChallenges: string[]; // Related challenge IDs
  commonMistakes?: string[]; // Common pitfalls to avoid
  optimizationTips?: string[]; // Performance optimization tips
  interviewTips?: string[]; // Tips for explaining in an interview
  author: string; // Creator of this editorial (e.g., "DevVlt Team")
  difficulty: "Easy" | "Medium" | "Hard"; // Challenge difficulty
  estimatedReadTime?: number; // Estimated time to read in minutes
  upvotes: number; // User upvotes (for future feature)
  createdAt: Date;
  updatedAt: Date;
}

const AlternativeApproachSchema = new Schema<IAlternativeApproach>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    timeComplexity: { type: String, required: true },
    spaceComplexity: { type: String, required: true },
    whenToUse: { type: String },
  },
  { _id: false }
);

const EditorialSolutionSchema = new Schema<IEditorialSolution>(
  {
    challengeId: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    explanation: {
      type: String,
      required: true,
    },
    timeComplexity: {
      type: String,
      required: true,
    },
    spaceComplexity: {
      type: String,
      required: true,
    },
    approach: {
      type: String,
      required: true,
    },
    keyInsights: {
      type: [String],
      default: [],
    },
    isPrimary: {
      type: Boolean,
      default: true,
    },
    alternatives: {
      type: [AlternativeApproachSchema],
      default: [],
    },
    relatedTopics: {
      type: [String],
      default: [],
    },
    relatedChallenges: {
      type: [String],
      default: [],
    },
    commonMistakes: {
      type: [String],
      default: [],
    },
    optimizationTips: {
      type: [String],
      default: [],
    },
    interviewTips: {
      type: [String],
      default: [],
    },
    author: {
      type: String,
      default: "DevVlt Team",
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    estimatedReadTime: {
      type: Number,
      min: 1,
      max: 30,
    },
    upvotes: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

// Indexes for efficient queries
EditorialSolutionSchema.index({ challengeId: 1, language: 1 });
EditorialSolutionSchema.index({ challengeId: 1, isPrimary: 1 });
EditorialSolutionSchema.index({ difficulty: 1 });
EditorialSolutionSchema.index({ relatedTopics: 1 });

const EditorialSolution =
  models?.EditorialSolution ||
  model<IEditorialSolution>("EditorialSolution", EditorialSolutionSchema);

export default EditorialSolution;
