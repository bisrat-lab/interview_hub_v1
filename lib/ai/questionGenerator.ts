// Server-only module, deliberately NOT a server action.
// AI question generation (paid OpenAI calls). Called only from
// ownership-checked server code (interview simulation and API routes).
// Exposing these as "use server" exports would let anyone invoke them
// directly from the browser.
import "server-only";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewConversation, { ICurrentQuestion, IMessage } from "@/lib/models/interviewConversation.model";
import AnswerEvaluation from "@/lib/models/answerEvaluation.model";
import { generateStructuredContentWithRetry } from "./openaiService";
import { v4 as uuidv4 } from "uuid";

// Interface for question generation context
export interface QuestionGenerationContext {
  sessionId: string;
  jobDescription: string;
  resumeText?: string;
  interviewType: "technical" | "behavioral" | "pressure" | "live-coding";
  difficulty: "adaptive" | "easy" | "medium" | "hard";
  isPressureMode: boolean;
  previousAnswers?: Array<{
    question: string;
    answer: string;
    score: number;
    category: string;
    difficulty: string;
  }>;
  currentDifficultyLevel?: "easy" | "medium" | "hard";
}

// Interface for AI-generated question
interface GeneratedQuestion {
  question: string;
  expectedKeyPoints: string[];
  difficulty: "easy" | "medium" | "hard";
  category: string;
  followUpContext?: string; // Context for follow-up questions
}

/**
 * Generate the first question for the interview
 * @param context - Question generation context
 * @returns First question
 */
export async function generateFirstQuestion(context: QuestionGenerationContext) {
  try {
    await connectToDatabase();

    // Start with easy difficulty for first question
    const initialDifficulty = context.difficulty === "adaptive" ? "easy" :
      (context.difficulty === "easy" || context.difficulty === "medium" || context.difficulty === "hard"
        ? context.difficulty
        : "easy");

    const prompt = buildQuestionPrompt({
      ...context,
      currentDifficultyLevel: initialDifficulty,
      questionNumber: 1,
      isFirstQuestion: true,
    });

    const generatedQuestion = await generateStructuredContentWithRetry<GeneratedQuestion>(
      prompt,
      3
    );

    // Create question ID
    const questionId = `q-${Date.now()}-${uuidv4().substring(0, 8)}`;

    // Create current question object
    const currentQuestion: ICurrentQuestion = {
      id: questionId,
      question: generatedQuestion.question,
      expectedKeyPoints: generatedQuestion.expectedKeyPoints,
      difficulty: generatedQuestion.difficulty,
      category: generatedQuestion.category,
      askedAt: new Date(),
      timeLimit: context.isPressureMode ? 60 : undefined,
    };

    // Update conversation with first question
    const conversation = await InterviewConversation.findOne({
      sessionId: context.sessionId,
    });

    if (!conversation) {
      throw new Error("Conversation not found");
    }

    conversation.messages.push({
      role: "ai",
      content: generatedQuestion.question,
      timestamp: new Date(),
      messageType: "question",
      metadata: {
        questionId,
      },
    });

    conversation.currentQuestion = currentQuestion;
    await conversation.save();

    return {
      success: true,
      data: currentQuestion,
    };
  } catch (error: any) {
    console.error("Error generating first question:", error);
    return {
      success: false,
      message: error.message || "Failed to generate first question.",
    };
  }
}

/**
 * Generate next question based on previous answers
 * @param context - Question generation context
 * @returns Next question
 */
export async function generateNextQuestion(context: QuestionGenerationContext) {
  try {
    await connectToDatabase();

    // Get conversation history
    const conversation = await InterviewConversation.findOne({
      sessionId: context.sessionId,
    });

    if (!conversation) {
      return {
        success: false,
        message: "Conversation not found.",
      };
    }

    // Get recent evaluations to determine difficulty
    const recentEvaluations = await AnswerEvaluation.find({
      sessionId: context.sessionId,
    })
      .sort({ evaluatedAt: -1 })
      .limit(3)
      .lean();

    // Calculate adaptive difficulty
    const nextDifficulty = calculateNextDifficulty(
      recentEvaluations,
      context.currentDifficultyLevel || "easy",
      context.difficulty
    );

    // Check if previous answer mentioned any topics to follow up on
    const lastUserMessage = conversation.messages
      .filter((m: IMessage) => m.role === "user")
      .slice(-1)[0];

    // Build prompt with conversation context
    const prompt = buildQuestionPrompt({
      ...context,
      currentDifficultyLevel: nextDifficulty,
      questionNumber: recentEvaluations.length + 2, // +1 for next, +1 for 1-based
      isFirstQuestion: false,
      previousAnswers: recentEvaluations.map((e) => ({
        question: e.questionText,
        answer: e.userAnswer,
        score: e.evaluation.score,
        category: e.questionCategory,
        difficulty: e.questionDifficulty,
      })),
      lastAnswer: lastUserMessage?.content,
    });

    const generatedQuestion = await generateStructuredContentWithRetry<GeneratedQuestion>(
      prompt,
      3
    );

    // Create question ID
    const questionId = `q-${Date.now()}-${uuidv4().substring(0, 8)}`;

    // Create current question object
    const currentQuestion: ICurrentQuestion = {
      id: questionId,
      question: generatedQuestion.question,
      expectedKeyPoints: generatedQuestion.expectedKeyPoints,
      difficulty: generatedQuestion.difficulty,
      category: generatedQuestion.category,
      askedAt: new Date(),
      timeLimit: context.isPressureMode ? 60 : undefined,
    };

    // Update conversation
    conversation.messages.push({
      role: "ai",
      content: generatedQuestion.question,
      timestamp: new Date(),
      messageType: determineQuestionType(generatedQuestion, lastUserMessage?.content),
      metadata: {
        questionId,
      },
    });

    conversation.currentQuestion = currentQuestion;
    await conversation.save();

    return {
      success: true,
      data: currentQuestion,
    };
  } catch (error: any) {
    console.error("Error generating next question:", error);
    return {
      success: false,
      message: error.message || "Failed to generate next question.",
    };
  }
}

/**
 * Build the prompt for question generation
 */
function buildQuestionPrompt(params: {
  jobDescription: string;
  resumeText?: string;
  interviewType: string;
  currentDifficultyLevel: string;
  questionNumber: number;
  isFirstQuestion: boolean;
  previousAnswers?: any[];
  lastAnswer?: string;
  isPressureMode: boolean;
}): string {
  const {
    jobDescription,
    resumeText,
    interviewType,
    currentDifficultyLevel,
    questionNumber,
    isFirstQuestion,
    previousAnswers,
    lastAnswer,
    isPressureMode,
  } = params;

  let prompt = `You are an expert technical interviewer conducting a ${interviewType} interview. Generate the next interview question.

**Context:**
- Job Description: ${jobDescription.substring(0, 500)}
${resumeText ? `- Candidate Resume: ${resumeText.substring(0, 500)}` : ""}
- Question Number: ${questionNumber}
- Target Difficulty: ${currentDifficultyLevel}
- Pressure Mode: ${isPressureMode ? "Yes (Expect concise, focused answers)" : "No"}

`;

  if (interviewType === "technical") {
    prompt += `
**Technical Interview Guidelines:**
- Focus on algorithms, data structures, system design, or coding concepts
- Ask questions that reveal problem-solving approach and technical depth
- For ${currentDifficultyLevel} difficulty:
  - Easy: Basic concepts, syntax, simple algorithms
  - Medium: Practical application, optimization, trade-offs
  - Hard: Complex algorithms, system design, scalability
`;
  } else if (interviewType === "behavioral") {
    prompt += `
**Behavioral Interview Guidelines:**
- Focus on past experiences, leadership, teamwork, problem-solving
- Ask STAR format questions (Situation, Task, Action, Result)
- For ${currentDifficultyLevel} difficulty:
  - Easy: General experiences, straightforward situations
  - Medium: Conflict resolution, leadership challenges
  - Hard: Complex team dynamics, strategic decisions, failures
`;
  } else if (interviewType === "live-coding") {
    prompt += `
**Live Coding Interview Guidelines:**
- Provide a specific coding problem to solve
- For ${currentDifficultyLevel} difficulty:
  - Easy: Simple string/array manipulation, basic loops
  - Medium: Two pointers, sliding window, recursion
  - Hard: Dynamic programming, graph algorithms, complex data structures
`;
  }

  if (!isFirstQuestion && previousAnswers && previousAnswers.length > 0) {
    prompt += `\n**Previous Questions & Performance:**\n`;
    previousAnswers.slice(-2).forEach((ans, idx) => {
      prompt += `${idx + 1}. Q: "${ans.question.substring(0, 100)}..."
   Score: ${ans.score}/100, Difficulty: ${ans.difficulty}, Category: ${ans.category}\n`;
    });

    if (lastAnswer) {
      prompt += `\n**Last Answer Excerpt:** "${lastAnswer.substring(0, 200)}..."\n`;
      prompt += `Consider asking a follow-up question that digs deeper into something they mentioned, or moves to a new related topic.\n`;
    }
  }

  prompt += `
**Your Task:**
Generate ONE interview question as JSON with this exact structure:
{
  "question": "Your interview question here",
  "expectedKeyPoints": ["key point 1", "key point 2", "key point 3"],
  "difficulty": "${currentDifficultyLevel}",
  "category": "Relevant category (e.g., Algorithms, System Design, Leadership, Teamwork)"
}

**Requirements:**
- Question must be clear, specific, and appropriate for ${currentDifficultyLevel} level
- expectedKeyPoints should list 3-5 key concepts/points a strong answer would cover
- ${isPressureMode ? "Keep question concise and focused (suitable for 60-second answers)" : "Question can be more exploratory"}
- ${!isFirstQuestion ? "Build on previous conversation naturally" : "Start with a warm-up question"}
- Do NOT repeat previous questions or categories
`;

  return prompt;
}

/**
 * Calculate next difficulty level using adaptive algorithm
 */
function calculateNextDifficulty(
  recentEvaluations: any[],
  currentLevel: "easy" | "medium" | "hard",
  difficultyMode: string
): "easy" | "medium" | "hard" {
  // If not adaptive mode, keep same difficulty
  if (difficultyMode !== "adaptive") {
    return currentLevel;
  }

  // Not enough data, keep current
  if (recentEvaluations.length < 2) {
    return currentLevel;
  }

  // Get last 3 scores
  const recentScores = recentEvaluations.slice(0, 3).map((e) => e.evaluation.score);
  const avgScore = recentScores.reduce((sum, s) => sum + s, 0) / recentScores.length;

  // Check consistency (all scores within 20 points)
  const maxScore = Math.max(...recentScores);
  const minScore = Math.min(...recentScores);
  const isConsistent = maxScore - minScore <= 20;

  // Adaptive logic
  if (avgScore >= 85 && isConsistent) {
    // Strong performance → increase difficulty
    if (currentLevel === "easy") return "medium";
    if (currentLevel === "medium") return "hard";
    return "hard"; // Already at max
  }

  if (avgScore <= 50) {
    // Weak performance → decrease difficulty
    if (currentLevel === "hard") return "medium";
    if (currentLevel === "medium") return "easy";
    return "easy"; // Already at min
  }

  // Average performance → keep same level
  return currentLevel;
}

/**
 * Determine if question is a follow-up or new question
 */
function determineQuestionType(
  question: GeneratedQuestion,
  lastAnswer?: string
): "question" | "followup" {
  if (!lastAnswer) return "question";

  // Simple heuristic: if question is short and references previous answer, it's a follow-up
  if (question.question.length < 150 &&
      (question.question.toLowerCase().includes("you mentioned") ||
       question.question.toLowerCase().includes("can you elaborate") ||
       question.question.toLowerCase().includes("tell me more"))) {
    return "followup";
  }

  return "question";
}
