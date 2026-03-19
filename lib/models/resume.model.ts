import { Schema, Document, models, model } from "mongoose";
import { ParsedResumeData } from "../ai/parseResume";

// Interface for Resume Document
export interface IResume extends Document {
  userId: Schema.Types.ObjectId; // Reference to User
  name: string; // User-provided name (e.g., "My Frontend Resume")
  resumeText: string; // The actual resume content
  isDefault: boolean; // Is this the user's default resume?
  parsedData?: ParsedResumeData; // Cached parsed resume data from AI
  lastUsedAt?: Date; // Track when resume was last used in job prep
  createdAt: Date; // Timestamp when resume was created
  updatedAt: Date; // Timestamp when resume was last updated
}

const ResumeSchema = new Schema<IResume>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Index for faster user queries
    },
    name: {
      type: String,
      required: [true, "Resume name is required"],
      trim: true,
      minlength: [1, "Resume name must be at least 1 character"],
      maxlength: [100, "Resume name must be less than 100 characters"],
    },
    resumeText: {
      type: String,
      required: [true, "Resume text is required"],
      trim: true,
      minlength: [50, "Resume text must be at least 50 characters"],
    },
    isDefault: {
      type: Boolean,
      default: false,
      index: true, // Index for finding default resume quickly
    },
    parsedData: {
      type: Schema.Types.Mixed, // Store parsed resume data as object
      default: null,
    },
    lastUsedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true } // Automatically add `createdAt` and `updatedAt` fields
);

// Compound index for efficient querying of user's default resume
ResumeSchema.index({ userId: 1, isDefault: 1 });

// Compound index for efficient querying of user's resumes sorted by usage
ResumeSchema.index({ userId: 1, lastUsedAt: -1 });

// Pre-save middleware to ensure only one default resume per user
ResumeSchema.pre("save", async function (next) {
  // Only run if isDefault is being set to true
  if (this.isDefault && this.isModified("isDefault")) {
    // Find other default resumes for this user and set them to false
    await Resume.updateMany(
      {
        userId: this.userId,
        _id: { $ne: this._id }, // Exclude current document
        isDefault: true,
      },
      { isDefault: false }
    );
  }
  next();
});

const Resume = models?.Resume || model<IResume>("Resume", ResumeSchema);

export default Resume;
