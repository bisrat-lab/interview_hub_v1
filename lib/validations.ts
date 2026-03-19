import { z } from "zod";

export const questionSchema = z.object({
  question: z.string().trim().min(10, "Question must be at least 10 characters long."),
  answer: z.string().trim().min(10, "Answer must be at least 10 characters long."),
  category: z.string().trim().min(1, "Category is required."),
  level: z.string().trim().min(1, "Level is required."),
  type: z.string().trim().min(1, "Type is required."),
  interview: z.string().trim().min(1, "Interview Type is required."),
  codeExample: z.string().trim().optional(),
});



export const userQuestionSchema = z.object({
  question: z.string().trim().min(10, "Question must be at least 10 characters long."),
  answer: z.string().trim().optional(),
  category: z.string().trim().min(1, "Category is required."),
  level: z.string().trim().min(1, "Level is required."),
  type: z.string().trim().min(1, "Type is required."),
  interview: z.string().trim().min(1, "Interview Type is required."),
  codeExample: z.string().trim().optional(),
  company: z.string().trim().optional(),
});

export const blogSchema = z.object({
  title: z.string().trim().min(10, "Question must be at least 10 characters long."),
  category: z.string().trim().min(1, "Category is required."),
  image: z.any().optional(),

});

export const jobPrepSchema = z.object({
  jobDescription: z
    .string()
    .trim()
    .min(50, "Job description must be at least 50 characters long."),
  resumeText: z
    .string()
    .trim()
    .optional(),
  jobRole: z
    .string()
    .trim()
    .optional(),
  yearsOfExperience: z
    .number()
    .int()
    .min(0, "Years of experience must be 0 or greater.")
    .max(50, "Years of experience must be 50 or less.")
    .optional()
    .or(z.string().transform((val) => (val === "" ? undefined : parseInt(val, 10)))),
});