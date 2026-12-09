import { Types } from "mongoose";

export interface InterviewQuestion {
    _id: string; // MongoDB ObjectId as string
    question: string; // The interview question
    answer?: string; // The answer to the question
    description?: string; // Additional description or explanation
    codeExample?: string; // Code example to demonstrate the answer
    category?: string; // Category (e.g., JavaScript, HTML, CSS)
    level: string; // Difficulty level (e.g., Easy, Medium, Hard)
    type?: string; // Type (e.g., Technical, Behavioral)
    createdBy?: string; // User who created the question (MongoDB ObjectId as string)
    likes?: number; // Number of likes
    createdAt?: Date; // Timestamp when the question was created
    updatedAt?: Date; // Timestamp when the question was last updated
    isLocked?: boolean; // Set server-side when the viewer may not see the answer (answer fields are stripped)
    quickAnswerPreview?: boolean; // Set server-side (with isLocked) when only the reviewed quickAnswer is public (SEO Phase 2A pilot)

    // Structured content (contentVersion 2). All optional; legacy documents omit them.
    // See lib/interview/questionContent.ts for rendering rules.
    quickAnswer?: string;
    detailedExplanation?: string;
    codeLanguage?: string;
    codeExplanation?: string;
    realWorldExample?: string;
    commonMistakes?: string[];
    followUpQuestions?: string[];
    tags?: string[];
    references?: { title: string; url: string }[];
    contentVersion?: number;
    reviewStatus?: string;
  }



export interface QuestionFormData {
  question: string;
  answer: string;
  category: string;
  level: string;
  type: string;
  codeExample?: string;
}

export interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}

export interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  error?: string;
  placeholder?: string;
  required?: boolean;
}

export interface InterviewQuestion {
  question: string;
  answer: string;
  category: string;
  level: string;
  type: string;
  codeExample?: string;
}






export interface IInterviewQuestion {
  question: string;
  answer: string;
  description?: string;
  codeExample?: string;
  category: string;
  level: string;
  type: string;
  createdBy: Types.ObjectId; // Reference to the User model
  likes?: number;
}

export interface CreateInterviewParams {
  question: string;
  answer: string;
  description?: string;
  codeExample?: string;
  category: string;
  level: string;
  type: string;
  interview: string;
  createdBy: string; // User ID as a string
}


export interface CreateUserInterviewParams {
  question: string;
  answer?: string;
  description?: string;
  codeExample?: string;
  category: string;
  level: string;
  type: string;
  interview: string;
  status: string;
  company ?:string;
  createdBy: string; // User ID as a string
}

export interface User {
  clerkId: string;
  email: string;
  photo: string;
  firstName: string;
  lastName: string;
  username: string;
  role: string;
  posts: string;
  createdAt: string;
}

export interface UserListProps {
  users: User[];
}

// types.ts
export interface Post {
  _id: string;
  question: string;
  answer?: string;
  category: string;
  company?: string;
  status: "Pending" | "Approved" | "Rejected";
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserPostListProps {
  posts: Post[];
}