import { Schema, Document, models, model } from "mongoose";

// Interface for session metadata
export interface ISessionMetadata {
  questionsAsked: number;
  currentQuestionIndex: number;
  isPressureMode: boolean;
  timerEnabled: boolean;
  timePerQuestion?: number; // seconds
  questionsCompleted: number;
}

// Main InterviewSession Interface
export interface IInterviewSession extends Document {
  userId: Schema.Types.ObjectId; // Reference to User
  jobDescription: string;
  resumeText?: string;
  resumeId?: Schema.Types.ObjectId; // Reference to Resume
  interviewType: "technical" | "behavioral" | "pressure" | "live-coding";
  difficulty: "adaptive" | "easy" | "medium" | "hard";
  status: "in_progress" | "completed" | "abandoned";
  startedAt: Date;
  completedAt?: Date;
  totalDuration: number; // Total time in seconds
  sessionMetadata: ISessionMetadata;
  creditsCharged: number; // Credits deducted for this session
  createdAt: Date;
  updatedAt: Date;
}

// Define the Mongoose schema
const SessionMetadataSchema = new Schema<ISessionMetadata>(
  {
    questionsAsked: {
      type: Number,
      required: true,
      default: 0,
    },
    currentQuestionIndex: {
      type: Number,
      required: true,
      default: 0,
    },
    isPressureMode: {
      type: Boolean,
      required: true,
      default: false,
    },
    timerEnabled: {
      type: Boolean,
      required: true,
      default: false,
    },
    timePerQuestion: {
      type: Number, // seconds
      required: false,
    },
    questionsCompleted: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { _id: false }
);

const InterviewSessionSchema = new Schema<IInterviewSession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    jobDescription: {
      type: String,
      required: true,
    },
    resumeText: {
      type: String,
      required: false,
    },
    resumeId: {
      type: Schema.Types.ObjectId,
      ref: "Resume",
      required: false,
    },
    interviewType: {
      type: String,
      enum: ["technical", "behavioral", "pressure", "live-coding"],
      required: true,
      default: "technical",
    },
    difficulty: {
      type: String,
      enum: ["adaptive", "easy", "medium", "hard"],
      required: true,
      default: "adaptive",
    },
    status: {
      type: String,
      enum: ["in_progress", "completed", "abandoned"],
      required: true,
      default: "in_progress",
      index: true,
    },
    startedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    completedAt: {
      type: Date,
      required: false,
    },
    totalDuration: {
      type: Number,
      required: true,
      default: 0,
    },
    sessionMetadata: {
      type: SessionMetadataSchema,
      required: true,
      default: () => ({
        questionsAsked: 0,
        currentQuestionIndex: 0,
        isPressureMode: false,
        timerEnabled: false,
        questionsCompleted: 0,
      }),
    },
    creditsCharged: {
      type: Number,
      required: true,
      default: 5, // Default credit cost
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  }
);

// Indexes for query optimization
InterviewSessionSchema.index({ userId: 1, status: 1 });
InterviewSessionSchema.index({ userId: 1, createdAt: -1 });
InterviewSessionSchema.index({ status: 1, startedAt: 1 });

// Automatically calculate duration when completing session
InterviewSessionSchema.pre("save", function (next) {
  if (this.status === "completed" && !this.completedAt) {
    this.completedAt = new Date();
    this.totalDuration = Math.floor(
      (this.completedAt.getTime() - this.startedAt.getTime()) / 1000
    );
  }
  next();
});

// Export the model
const InterviewSession =
  models.InterviewSession ||
  model<IInterviewSession>("InterviewSession", InterviewSessionSchema);

export default InterviewSession;
