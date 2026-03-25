import { Schema, Document, models, model } from "mongoose";

// Interface for individual messages
export interface IMessage {
  role: "ai" | "user";
  content: string;
  timestamp: Date;
  messageType: "question" | "answer" | "evaluation" | "followup" | "system";
  metadata?: {
    questionId?: string;
    score?: number;
    responseTime?: number; // seconds
  };
}

// Interface for current question being asked
export interface ICurrentQuestion {
  id: string; // Unique identifier for this question in the session
  question: string;
  expectedKeyPoints: string[];
  difficulty: "easy" | "medium" | "hard";
  category: string;
  askedAt: Date;
  timeLimit?: number; // seconds (for pressure mode)
}

// Main InterviewConversation Interface
export interface IInterviewConversation extends Document {
  sessionId: Schema.Types.ObjectId; // Reference to InterviewSession
  messages: IMessage[];
  currentQuestion: ICurrentQuestion | null;
  conversationStartedAt: Date;
  lastMessageAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Define the Mongoose schemas
const MessageSchema = new Schema<IMessage>(
  {
    role: {
      type: String,
      enum: ["ai", "user"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
    messageType: {
      type: String,
      enum: ["question", "answer", "evaluation", "followup", "system"],
      required: true,
    },
    metadata: {
      questionId: { type: String, required: false },
      score: { type: Number, required: false },
      responseTime: { type: Number, required: false },
    },
  },
  { _id: false }
);

const CurrentQuestionSchema = new Schema<ICurrentQuestion>(
  {
    id: {
      type: String,
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    expectedKeyPoints: {
      type: [String],
      required: true,
      default: [],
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
    askedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    timeLimit: {
      type: Number, // seconds
      required: false,
    },
  },
  { _id: false }
);

const InterviewConversationSchema = new Schema<IInterviewConversation>(
  {
    sessionId: {
      type: Schema.Types.ObjectId,
      ref: "InterviewSession",
      required: true,
      unique: true, // One conversation per session
      index: true,
    },
    messages: {
      type: [MessageSchema],
      required: true,
      default: [],
    },
    currentQuestion: {
      type: CurrentQuestionSchema,
      required: false,
      default: null,
    },
    conversationStartedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    lastMessageAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Update lastMessageAt whenever a message is added
InterviewConversationSchema.pre("save", function (next) {
  if (this.messages && this.messages.length > 0) {
    this.lastMessageAt = this.messages[this.messages.length - 1].timestamp;
  }
  next();
});

// Indexes for query optimization
InterviewConversationSchema.index({ lastMessageAt: -1 });

// Export the model
const InterviewConversation =
  models.InterviewConversation ||
  model<IInterviewConversation>("InterviewConversation", InterviewConversationSchema);

export default InterviewConversation;
