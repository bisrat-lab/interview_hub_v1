import { Schema, Document, models, model } from "mongoose";

// Interface for Interview Question
export interface IInterviewQuestion {
  question: string;
  expectedAnswer: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

// Interface for Coding Challenge
export interface ICodingChallenge {
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  technologies: string[];
  testCases?: string[];
}

// Interface for Skill Gap (Enhanced with Resume Weakness Detection)
export interface ISkillGap {
  skill: string;
  status: "strong" | "missing" | "weak";
  recommendation: string;
  weaknessType?: "keyword" | "formatting" | "experience" | "ats"; // Type of resume weakness
  severity?: "critical" | "moderate" | "minor"; // Severity of the weakness
  resumeContext?: string; // Context from resume or what's missing
}

// Interface for Preparation Day
export interface IPreparationDay {
  day: number;
  title: string;
  topics: string[];
  tasks: string[];
}

// Interface for Resume Question
export interface IResumeQuestion {
  question: string;
  relatedProject?: string;
  category: string;
}

// Interface for Tailored Resume Section
export interface ITailoredResumeSection {
  name: string; // Section name (e.g., "Summary", "Experience", "Skills")
  original: string; // Original text from user's resume
  optimized: string; // AI-optimized version
  changes: string[]; // List of specific changes made
  reasoning: string; // Why these changes improve the resume
  userAction?: "accepted" | "rejected" | "edited"; // User's decision on this section
}

// Interface for Tailored Resume
export interface ITailoredResume {
  generated: boolean; // Whether tailored resume has been generated
  sections: ITailoredResumeSection[]; // All resume sections with optimizations
  summary: {
    keywordsAdded: string[]; // ATS keywords added
    verbsStrengthened: number; // Count of weak verbs replaced with action verbs
    metricsAdded: number; // Count of quantifiable metrics added
  };
  generatedAt?: Date; // When tailored resume was generated
}

// Interface for Progress Tracking
export interface IProgress {
  questionsPracticed: number[]; // Indices of questions practiced
  challengesCompleted: number[]; // Indices of challenges completed
  studyPlanDaysCompleted: number[]; // Days marked as complete
  currentStep: number; // Current step in the flow (1-7)
  lastAccessedAt?: Date; // Last time user accessed this session
}

// Main JobPrepSession Interface
export interface IJobPrepSession extends Document {
  userId: Schema.Types.ObjectId; // Reference to User
  jobDescription: string; // Job description provided by user
  resumeText?: string; // Resume text pasted by user
  resumeId?: Schema.Types.ObjectId; // Reference to Resume used (if from saved resumes)
  jobRole?: string; // Optional job role
  yearsOfExperience?: number; // Optional years of experience

  // AI Generated Data
  extractedSkills: string[]; // Skills extracted from job description
  interviewQuestions: IInterviewQuestion[]; // Generated interview questions
  codingChallenges: ICodingChallenge[]; // Generated coding challenges
  skillGaps: ISkillGap[]; // Skill gap analysis
  preparationPlan: IPreparationDay[]; // Day-by-day preparation roadmap
  resumeQuestions: IResumeQuestion[]; // Resume-based questions (if resume provided)

  // Tailored Resume Feature (NEW)
  tailoredResume?: ITailoredResume; // AI-generated optimized resume for this job

  // Progress Tracking (NEW)
  progress: IProgress; // User's progress through the step-by-step flow

  // View Preference (NEW)
  viewMode: "step-by-step" | "classic"; // User's preferred view mode

  // Metadata
  status: "pending" | "completed" | "failed"; // Processing status
  errorMessage?: string; // Error message if generation failed
  generatedAt?: Date; // When AI generation completed
  createdAt: Date; // Timestamp when session was created
  updatedAt: Date; // Timestamp when session was last updated
}

const InterviewQuestionSchema = new Schema({
  question: { type: String, required: true },
  expectedAnswer: { type: String, required: true },
  category: { type: String, required: true },
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    required: true
  },
}, { _id: false });

const CodingChallengeSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    required: true
  },
  technologies: [{ type: String }],
  testCases: [{ type: String }],
}, { _id: false });

const SkillGapSchema = new Schema({
  skill: { type: String, required: true },
  status: {
    type: String,
    enum: ["strong", "missing", "weak"],
    required: true
  },
  recommendation: { type: String, required: true },
  weaknessType: {
    type: String,
    enum: ["keyword", "formatting", "experience", "ats"],
  },
  severity: {
    type: String,
    enum: ["critical", "moderate", "minor"],
  },
  resumeContext: { type: String },
}, { _id: false });

const PreparationDaySchema = new Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  topics: [{ type: String }],
  tasks: [{ type: String }],
}, { _id: false });

const ResumeQuestionSchema = new Schema({
  question: { type: String, required: true },
  relatedProject: { type: String },
  category: { type: String, required: true },
}, { _id: false });

const TailoredResumeSectionSchema = new Schema({
  name: { type: String, required: true },
  original: { type: String, required: true },
  optimized: { type: String, required: true },
  changes: [{ type: String }],
  reasoning: { type: String, required: true },
  userAction: {
    type: String,
    enum: ["accepted", "rejected", "edited"],
  },
}, { _id: false });

const TailoredResumeSchema = new Schema({
  generated: { type: Boolean, default: false },
  sections: [TailoredResumeSectionSchema],
  summary: {
    keywordsAdded: [{ type: String }],
    verbsStrengthened: { type: Number, default: 0 },
    metricsAdded: { type: Number, default: 0 },
  },
  generatedAt: { type: Date },
}, { _id: false });

const ProgressSchema = new Schema({
  questionsPracticed: [{ type: Number }],
  challengesCompleted: [{ type: Number }],
  studyPlanDaysCompleted: [{ type: Number }],
  currentStep: { type: Number, default: 1 },
  lastAccessedAt: { type: Date },
}, { _id: false });

const JobPrepSessionSchema = new Schema<IJobPrepSession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true // Index for faster user queries
    },
    jobDescription: { type: String, required: true },
    resumeText: { type: String },
    resumeId: {
      type: Schema.Types.ObjectId,
      ref: "Resume",
      default: null,
    }, // Reference to Resume used (if from saved resumes)
    jobRole: { type: String },
    yearsOfExperience: { type: Number },

    // AI Generated Data
    extractedSkills: [{ type: String }],
    interviewQuestions: [InterviewQuestionSchema],
    codingChallenges: [CodingChallengeSchema],
    skillGaps: [SkillGapSchema],
    preparationPlan: [PreparationDaySchema],
    resumeQuestions: [ResumeQuestionSchema],

    // Tailored Resume Feature (NEW)
    tailoredResume: {
      type: TailoredResumeSchema,
      default: null,
    },

    // Progress Tracking (NEW)
    progress: {
      type: ProgressSchema,
      default: () => ({
        questionsPracticed: [],
        challengesCompleted: [],
        studyPlanDaysCompleted: [],
        currentStep: 1,
      }),
    },

    // View Preference (NEW)
    viewMode: {
      type: String,
      enum: ["step-by-step", "classic"],
      default: "step-by-step",
    },

    // Metadata
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending"
    },
    errorMessage: { type: String },
    generatedAt: { type: Date },
  },
  { timestamps: true } // Automatically add `createdAt` and `updatedAt` fields
);

// Index for faster user-based queries and sorting
JobPrepSessionSchema.index({ userId: 1, createdAt: -1 });

const JobPrepSession = models?.JobPrepSession || model<IJobPrepSession>("JobPrepSession", JobPrepSessionSchema);

export default JobPrepSession;
