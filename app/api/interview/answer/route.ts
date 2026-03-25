import { NextRequest, NextResponse } from "next/server";
import { evaluateAnswer, EvaluationContext } from "@/lib/ai/answerEvaluator";
import { generateNextQuestion } from "@/lib/ai/questionGenerator";
import { getSessionById } from "@/lib/ai/interviewSimulation";

/**
 * POST /api/interview/answer
 * Submit answer, get evaluation, and receive next question
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.sessionId || typeof body.sessionId !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Session ID is required.",
        },
        { status: 400 }
      );
    }

    if (!body.answer || typeof body.answer !== "string" || body.answer.trim().length < 20) {
      return NextResponse.json(
        {
          success: false,
          message: "Answer must be at least 20 characters long.",
        },
        { status: 400 }
      );
    }

    if (typeof body.responseTime !== "number" || body.responseTime < 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid response time is required.",
        },
        { status: 400 }
      );
    }

    // Get session to retrieve current question
    const sessionResult = await getSessionById(body.sessionId);

    if (!sessionResult.success || !("data" in sessionResult) || !sessionResult.data) {
      return NextResponse.json(
        {
          success: false,
          message: "Session not found or invalid.",
        },
        { status: 404 }
      );
    }

    const { session, conversation } = sessionResult.data;

    if (
      !session ||
      !conversation ||
      Array.isArray(session) ||
      Array.isArray(conversation) ||
      !conversation.currentQuestion
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "No active question found for this session.",
        },
        { status: 400 }
      );
    }

    // Evaluate the answer
    const evaluationContext: EvaluationContext = {
      sessionId: body.sessionId,
      questionId: conversation.currentQuestion.id,
      question: conversation.currentQuestion.question,
      userAnswer: body.answer,
      expectedKeyPoints: conversation.currentQuestion.expectedKeyPoints,
      category: conversation.currentQuestion.category,
      difficulty: conversation.currentQuestion.difficulty,
      interviewType: session.interviewType,
      responseTime: body.responseTime,
      isPressureMode: session.sessionMetadata.isPressureMode,
    };

    const evaluationResult = await evaluateAnswer(evaluationContext);

    if (!evaluationResult.success) {
      return NextResponse.json(evaluationResult, { status: 500 });
    }

    // Determine if we should ask another question
    const questionsCompleted = session.sessionMetadata.questionsCompleted + 1;
    const maxQuestions = body.maxQuestions || 10;
    const shouldContinue = questionsCompleted < maxQuestions;

    let nextQuestion = null;

    if (shouldContinue && !body.endInterview) {
      // Generate next question
      const nextQuestionResult = await generateNextQuestion({
        sessionId: body.sessionId,
        jobDescription: session.jobDescription,
        resumeText: session.resumeText,
        interviewType: session.interviewType,
        difficulty: session.difficulty,
        isPressureMode: session.sessionMetadata.isPressureMode,
        currentDifficultyLevel: evaluationResult.data?.nextDifficulty === "easier"
          ? (conversation.currentQuestion.difficulty === "medium" ? "easy" : conversation.currentQuestion.difficulty)
          : evaluationResult.data?.nextDifficulty === "harder"
          ? (conversation.currentQuestion.difficulty === "easy" ? "medium" : "hard")
          : conversation.currentQuestion.difficulty,
      });

      if (nextQuestionResult.success) {
        nextQuestion = nextQuestionResult.data;
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        evaluation: evaluationResult.data,
        nextQuestion,
        isComplete: !shouldContinue || !nextQuestion,
        questionsCompleted,
        totalQuestions: maxQuestions,
      },
    });
  } catch (error: any) {
    console.error("API Error - Submit Answer:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error. Please try again.",
      },
      { status: 500 }
    );
  }
}
