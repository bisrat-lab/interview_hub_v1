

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