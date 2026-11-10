// Server-only module, deliberately NOT a server action.
// AI answer evaluation (paid OpenAI calls). Called only from
// ownership-checked API route handlers.
// Exposing these as "use server" exports would let anyone invoke them
// directly from the browser.
import "server-only";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import AnswerEvaluation, { IEvaluationDetails } from "@/lib/models/answerEvaluation.model";
import InterviewConversation from "@/lib/models/interviewConversation.model";
import InterviewSession from "@/lib/models/interviewSession.model";
import { generateStructuredContentWithRetry } from "./openaiService";

// Interface for evaluation context
export interface EvaluationContext {
  sessionId: string;
  questionId: string;
  question: string;
  userAnswer: string;
  expectedKeyPoints: string[];
  category: string;
  difficulty: "easy" | "medium" | "hard";
  interviewType: "technical" | "behavioral" | "pressure" | "live-coding";
  responseTime: number; // seconds
  isPressureMode: boolean;
}

// Interface for AI evaluation response
interface AIEvaluationResponse {
  score: number;
  strengths: string[];
  weaknesses: string[];
  missedPoints: string[];
  improvements: string[];
  nextDifficulty: "easier" | "same" | "harder";
  scoreBreakdown: {
    correctness?: number;
    depth?: number;
    communication?: number;
    problemSolving?: number;
    codeQuality?: number;
    starFormat?: number;
    relevance?: number;
    specificity?: number;
    leadership?: number;
  };
}

/**
 * Evaluate user's answer and provide detailed feedback
 * @param context - Evaluation context
 * @returns Evaluation with score and feedback
 */
export async function evaluateAnswer(context: EvaluationContext) {
  try {
    await connectToDatabase();

    // Validate answer length
    if (context.userAnswer.trim().length < 20) {
      return {
        success: false,
        message: "Answer is too short. Please provide a more detailed response (at least 20 characters).",
      };
    }

    // Build evaluation prompt
    const prompt = buildEvaluationPrompt(context);

    // Get AI evaluation
    const aiEvaluation = await generateStructuredContentWithRetry<AIEvaluationResponse>(
      prompt,
      3
    );

    // Apply pressure mode penalty if answer took too long
    let finalScore = aiEvaluation.score;
    if (context.isPressureMode && context.responseTime > 60) {
      // Penalty: -1 point per 5 seconds over limit (max -10 points)
      const penalty = Math.min(10, Math.floor((context.responseTime - 60) / 5));
      finalScore = Math.max(0, finalScore - penalty);
    }

    // Create evaluation details
    const evaluationDetails: IEvaluationDetails = {
      score: finalScore,
      strengths: aiEvaluation.strengths,
      weaknesses: aiEvaluation.weaknesses,
      missedPoints: aiEvaluation.missedPoints,
      improvements: aiEvaluation.improvements,
      nextDifficulty: aiEvaluation.nextDifficulty,
      scoreBreakdown: aiEvaluation.scoreBreakdown,
    };

    // Save evaluation to database
    const evaluation = new AnswerEvaluation({
      sessionId: context.sessionId,
      questionId: context.questionId,
      questionText: context.question,
      questionCategory: context.category,
      questionDifficulty: context.difficulty,
      userAnswer: context.userAnswer,
      evaluation: evaluationDetails,
      responseTime: context.responseTime,
      evaluatedAt: new Date(),
    });

    await evaluation.save();

    // Update conversation with user's answer
    const conversation = await InterviewConversation.findOne({
      sessionId: context.sessionId,
    });

    if (conversation) {
      conversation.messages.push({
        role: "user",
        content: context.userAnswer,
        timestamp: new Date(),
        messageType: "answer",
        metadata: {
          questionId: context.questionId,
          score: finalScore,
          responseTime: context.responseTime,
        },
      });

      // Add evaluation feedback as system message
      const feedbackMessage = `Score: ${finalScore}/100\n\nStrengths: ${aiEvaluation.strengths.join(", ")}\n\nAreas for improvement: ${aiEvaluation.weaknesses.join(", ")}`;

      conversation.messages.push({
        role: "ai",
        content: feedbackMessage,
        timestamp: new Date(),
        messageType: "evaluation",
        metadata: {
          questionId: context.questionId,
          score: finalScore,
        },
      });

      await conversation.save();
    }

    // Update session metadata
    const session = await InterviewSession.findById(context.sessionId);
    if (session) {
      session.sessionMetadata.questionsCompleted += 1;
      await session.save();
    }

    return {
      success: true,
      data: {
        evaluationId: evaluation._id.toString(),
        score: finalScore,
        strengths: aiEvaluation.strengths,
        weaknesses: aiEvaluation.weaknesses,
        improvements: aiEvaluation.improvements,
        nextDifficulty: aiEvaluation.nextDifficulty,
        scoreBreakdown: aiEvaluation.scoreBreakdown,
      },
    };
  } catch (error: any) {
    console.error("Error evaluating answer:", error);
    return {
      success: false,
      message: error.message || "Failed to evaluate answer.",
    };
  }
}

/**
 * Build evaluation prompt based on interview type
 */
function buildEvaluationPrompt(context: EvaluationContext): string {
  const {
    question,
    userAnswer,
    expectedKeyPoints,
    category,
    difficulty,
    interviewType,
    responseTime,
    isPressureMode,
  } = context;

  let prompt = `You are an expert technical interviewer evaluating a candidate's answer. Provide a detailed, fair evaluation.

**Interview Type:** ${interviewType}
**Question Category:** ${category}
**Difficulty Level:** ${difficulty}
**Pressure Mode:** ${isPressureMode ? "Yes" : "No"}
**Response Time:** ${responseTime} seconds

**Question Asked:**
"${question}"

**Expected Key Points:**
${expectedKeyPoints.map((point, idx) => `${idx + 1}. ${point}`).join("\n")}

**Candidate's Answer:**
"${userAnswer}"

`;

  if (interviewType === "technical") {
    prompt += `
**Evaluation Criteria for Technical Interview:**
1. **Correctness (30%)**: Is the answer technically accurate?
2. **Depth (25%)**: How deep is their understanding? Do they explain concepts well?
3. **Communication (20%)**: Can they explain clearly?
4. **Problem-Solving (15%)**: Do they show good problem-solving approach?
5. **Code Quality (10%)**: If code provided, is it clean and efficient?

**Scoring Guidelines:**
- 90-100: Excellent - Comprehensive, accurate, shows deep understanding
- 75-89: Good - Solid answer, covers key points, minor gaps
- 60-74: Average - Basic understanding, missing some depth
- 40-59: Below Average - Significant gaps, superficial understanding
- 0-39: Poor - Incorrect, incomplete, or off-topic
`;
  } else if (interviewType === "behavioral") {
    prompt += `
**Evaluation Criteria for Behavioral Interview:**
1. **STAR Format (25%)**: Situation, Task, Action, Result - are they all clear?
2. **Relevance (25%)**: Is the example relevant to the question?
3. **Specificity (20%)**: Are they specific? Do they provide details?
4. **Leadership/Impact (20%)**: What was their role? What impact did they have?
5. **Communication (10%)**: Is the story well-told and engaging?

**Scoring Guidelines:**
- 90-100: Excellent - Clear STAR, specific, shows strong impact
- 75-89: Good - Good structure, relevant example, clear outcome
- 60-74: Average - Some structure, somewhat relevant, vague details
- 40-59: Below Average - Weak structure, generic, unclear impact
- 0-39: Poor - No clear example, irrelevant, or off-topic
`;
  } else if (interviewType === "live-coding") {
    prompt += `
**Evaluation Criteria for Live Coding:**
1. **Correctness (35%)**: Does the code work? Are edge cases handled?
2. **Code Quality (25%)**: Is it clean, readable, well-structured?
3. **Problem-Solving (20%)**: Good approach? Efficient algorithm?
4. **Communication (15%)**: Did they explain their thinking?
5. **Time/Space Complexity (5%)**: Did they consider optimization?

**Scoring Guidelines:**
- 90-100: Excellent - Working solution, optimal, clean code
- 75-89: Good - Working solution, mostly optimal, readable
- 60-74: Average - Working solution with minor bugs or suboptimal
- 40-59: Below Average - Partial solution or significant bugs
- 0-39: Poor - Non-working code or completely wrong approach
`;
  }

  prompt += `
**Your Task:**
Provide a JSON evaluation with this exact structure:
{
  "score": <number 0-100>,
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["weakness 1", "weakness 2"],
  "missedPoints": ["missed point 1", "missed point 2"],
  "improvements": ["specific improvement 1", "specific improvement 2", "specific improvement 3"],
  "nextDifficulty": "easier" | "same" | "harder",
  "scoreBreakdown": {
    ${interviewType === "technical" ? `
    "correctness": <0-100>,
    "depth": <0-100>,
    "communication": <0-100>,
    "problemSolving": <0-100>,
    "codeQuality": <0-100 if code provided>
    ` : interviewType === "behavioral" ? `
    "starFormat": <0-100>,
    "relevance": <0-100>,
    "specificity": <0-100>,
    "leadership": <0-100>,
    "communication": <0-100>
    ` : `
    "correctness": <0-100>,
    "codeQuality": <0-100>,
    "problemSolving": <0-100>,
    "communication": <0-100>
    `}
  }
}

**Important:**
- Be fair but honest
- Provide actionable, specific feedback
- Compare answer against expected key points
- ${isPressureMode ? "Consider that this was a pressure mode question (60s limit)" : ""}
- nextDifficulty: "easier" if score < 60, "same" if 60-80, "harder" if > 80
- strengths should highlight what they did well
- weaknesses should note what was missing or weak
- improvements should give specific, actionable advice
`;

  return prompt;
}

/**
 * Get all evaluations for a session
 * @param sessionId - Session ID
 * @returns List of evaluations with scores
 */
export async function getSessionEvaluations(sessionId: string) {
  try {
    await connectToDatabase();

    const evaluations = await AnswerEvaluation.find({ sessionId })
      .sort({ evaluatedAt: 1 })
      .lean();

    // Calculate summary statistics
    const totalScore = evaluations.reduce((sum, e) => sum + e.evaluation.score, 0);
    const avgScore = evaluations.length > 0 ? totalScore / evaluations.length : 0;
    const avgResponseTime =
      evaluations.reduce((sum, e) => sum + e.responseTime, 0) / evaluations.length || 0;

    return {
      success: true,
      data: {
        evaluations,
        summary: {
          totalQuestions: evaluations.length,
          averageScore: Math.round(avgScore),
          averageResponseTime: Math.round(avgResponseTime),
        },
      },
    };
  } catch (error: any) {
    console.error("Error fetching evaluations:", error);
    return {
      success: false,
      message: "Failed to fetch evaluations.",
    };
  }
}
