import { Schema, Document, models, model } from "mongoose";

// Interface for score breakdown by dimension
export interface IScoreBreakdown {
  communication: number; // 0-100
  technicalKnowledge: number; // 0-100
  problemSolving: number; // 0-100
  depth: number; // 0-100
  presentation: number; // 0-100 (behavioral interviews)
}

// Interface for category-specific scores
export interface ICategoryScore {
  category: string; // e.g., "Algorithms", "System Design", "Leadership"
  score: number; // 0-100
  questionsAnswered: number;
  averageResponseTime: number; // seconds
}

// Interface for performance timeline (question-by-question)
export interface IPerformanceDataPoint {
  questionIndex: number;
  score: number;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  timestamp: Date;
}

// Main InterviewReport Interface
export interface IInterviewReport extends Document {
  sessionId: Schema.Types.ObjectId; // Reference to InterviewSession (unique)
  userId: Schema.Types.ObjectId; // Reference to User
  overallScore: number; // 0-100 (weighted average of all answers)
  breakdown: IScoreBreakdown; // Score breakdown by dimension
  categoryScores: ICategoryScore[]; // Performance by category
  performanceTimeline: IPerformanceDataPoint[]; // Question-by-question timeline
  strengths: string[]; // Top performing areas
  weaknesses: string[]; // Areas needing improvement
  recommendations: string[]; // Actionable recommendations
  topPerformingAreas: string[]; // Categories where user excelled
  areasForImprovement: string[]; // Categories needing work
  interviewSummary: {
    totalQuestions: number;
    questionsAnswered: number;
    averageScore: number;
    averageResponseTime: number; // seconds
    difficultyDistribution: {
      easy: number;
      medium: number;
      hard: number;
    };
  };
  generatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Define the Mongoose schemas
const ScoreBreakdownSchema = new Schema<IScoreBreakdown>(
  {
    communication: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    technicalKnowledge: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    problemSolving: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    depth: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    presentation: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
  },
  { _id: false }
);

const CategoryScoreSchema = new Schema<ICategoryScore>(
  {
    category: {
      type: String,
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    questionsAnswered: {
      type: Number,
      required: true,
      default: 0,
    },
    averageResponseTime: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { _id: false }
);

const PerformanceDataPointSchema = new Schema<IPerformanceDataPoint>(
  {
    questionIndex: {
      type: Number,
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      required: true,
    },
  },
  { _id: false }
);

const InterviewSummarySchema = new Schema(
  {
    totalQuestions: {
      type: Number,
      required: true,
      default: 0,
    },
    questionsAnswered: {
      type: Number,
      required: true,
      default: 0,
    },
    averageScore: {
      type: Number,
      required: true,
      default: 0,
    },
    averageResponseTime: {
      type: Number,
      required: true,
      default: 0,
    },
    difficultyDistribution: {
      easy: { type: Number, required: true, default: 0 },
      medium: { type: Number, required: true, default: 0 },
      hard: { type: Number, required: true, default: 0 },
    },
  },
  { _id: false }
);

const InterviewReportSchema = new Schema<IInterviewReport>(
  {
    sessionId: {
      type: Schema.Types.ObjectId,
      ref: "InterviewSession",
      required: true,
      unique: true, // One report per session
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    breakdown: {
      type: ScoreBreakdownSchema,
      required: true,
    },
    categoryScores: {
      type: [CategoryScoreSchema],
      required: true,
      default: [],
    },
    performanceTimeline: {
      type: [PerformanceDataPointSchema],
      required: true,
      default: [],
    },
    strengths: {
      type: [String],
      required: true,
      default: [],
    },
    weaknesses: {
      type: [String],
      required: true,
      default: [],
    },
    recommendations: {
      type: [String],
      required: true,
      default: [],
    },
    topPerformingAreas: {
      type: [String],
      required: true,
      default: [],
    },
    areasForImprovement: {
      type: [String],
      required: true,
      default: [],
    },
    interviewSummary: {
      type: InterviewSummarySchema,
      required: true,
    },
    generatedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for query optimization
InterviewReportSchema.index({ userId: 1, generatedAt: -1 });
InterviewReportSchema.index({ overallScore: -1 });

// Export the model
const InterviewReport =
  models.InterviewReport ||
  model<IInterviewReport>("InterviewReport", InterviewReportSchema);

export default InterviewReport;
