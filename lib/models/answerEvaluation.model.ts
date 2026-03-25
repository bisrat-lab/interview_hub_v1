import { Schema, Document, models, model } from "mongoose";

// Interface for evaluation details
export interface IEvaluationDetails {
  score: number; // 0-100
  strengths: string[]; // What the candidate did well
  weaknesses: string[]; // Areas that need improvement
  missedPoints: string[]; // Key points that were not covered
  improvements: string[]; // Specific suggestions for improvement
  nextDifficulty: "easier" | "same" | "harder"; // Adaptive difficulty adjustment
  scoreBreakdown?: {
    correctness?: number; // Technical: correctness of answer
    depth?: number; // Technical: depth of understanding
    communication?: number; // How clearly they communicated
    problemSolving?: number; // Problem-solving approach
    codeQuality?: number; // Code quality (for live-coding)
    starFormat?: number; // Behavioral: STAR format adherence
    relevance?: number; // Behavioral: relevance to question
    specificity?: number; // Behavioral: specificity and detail
    leadership?: number; // Behavioral: leadership/impact
  };
}

// Main AnswerEvaluation Interface
export interface IAnswerEvaluation extends Document {
  sessionId: Schema.Types.ObjectId; // Reference to InterviewSession
  questionId: string; // ID of the question within the session
  questionText: string; // The actual question asked
  questionCategory: string; // Category (e.g., "Algorithms", "System Design")
  questionDifficulty: "easy" | "medium" | "hard";
  userAnswer: string; // The candidate's answer
  evaluation: IEvaluationDetails;
  responseTime: number; // Time taken to answer in seconds
  evaluatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Define the Mongoose schemas
const ScoreBreakdownSchema = new Schema(
  {
    correctness: { type: Number, required: false },
    depth: { type: Number, required: false },
    communication: { type: Number, required: false },
    problemSolving: { type: Number, required: false },
    codeQuality: { type: Number, required: false },
    starFormat: { type: Number, required: false },
    relevance: { type: Number, required: false },
    specificity: { type: Number, required: false },
    leadership: { type: Number, required: false },
  },
  { _id: false }
);

const EvaluationDetailsSchema = new Schema<IEvaluationDetails>(
  {
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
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
    missedPoints: {
      type: [String],
      required: true,
      default: [],
    },
    improvements: {
      type: [String],
      required: true,
      default: [],
    },
    nextDifficulty: {
      type: String,
      enum: ["easier", "same", "harder"],
      required: true,
      default: "same",
    },
    scoreBreakdown: {
      type: ScoreBreakdownSchema,
      required: false,
    },
  },
  { _id: false }
);

const AnswerEvaluationSchema = new Schema<IAnswerEvaluation>(
  {
    sessionId: {
      type: Schema.Types.ObjectId,
      ref: "InterviewSession",
      required: true,
    },
    questionId: {
      type: String,
      required: true,
    },
    questionText: {
      type: String,
      required: true,
    },
    questionCategory: {
      type: String,
      required: true,
    },
    questionDifficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
    },
    userAnswer: {
      type: String,
      required: true,
    },
    evaluation: {
      type: EvaluationDetailsSchema,
      required: true,
    },
    responseTime: {
      type: Number,
      required: true,
      default: 0,
    },
    evaluatedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
AnswerEvaluationSchema.index({ sessionId: 1, questionId: 1 });
AnswerEvaluationSchema.index({ sessionId: 1, evaluatedAt: 1 });
AnswerEvaluationSchema.index({ questionCategory: 1, "evaluation.score": -1 });

// Validate score is within range
AnswerEvaluationSchema.pre("save", function (next) {
  if (this.evaluation.score < 0 || this.evaluation.score > 100) {
    next(new Error("Score must be between 0 and 100"));
  }
  next();
});

// Export the model
const AnswerEvaluation =
  models.AnswerEvaluation ||
  model<IAnswerEvaluation>("AnswerEvaluation", AnswerEvaluationSchema);

export default AnswerEvaluation;
