"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import {
  MessageSquare,
  Send,
  Loader2,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy,
  Brain,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

interface CurrentQuestion {
  id: string;
  question: string;
  expectedKeyPoints: string[];
  difficulty: string;
  category: string;
  timeLimit?: number;
  askedAt: string;
}

interface SessionData {
  session: {
    _id: string;
    interviewType: string;
    difficulty: string;
    status: string;
    sessionMetadata: {
      questionsCompleted: number;
      isPressureMode: boolean;
      timerEnabled: boolean;
      timePerQuestion?: number;
    };
  };
  conversation: {
    currentQuestion: CurrentQuestion | null;
    messages: any[];
  };
}

interface EvaluationData {
  score: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  nextDifficulty: string;
  scoreBreakdown: any;
}

export default function InterviewSessionPage() {
  const router = useRouter();
  const params = useParams();
  const { isSignedIn, isLoaded } = useAuth();
  const sessionId = params.id as string;

  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [answer, setAnswer] = useState("");
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] = useState<EvaluationData | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  // Fetch session data
  useEffect(() => {
    const fetchSession = async () => {
      if (!sessionId) return;

      try {
        setLoading(true);
        const response = await fetch(`/api/interview/session/${sessionId}`);
        const result = await response.json();

        if (result.success && result.data) {
          setSessionData(result.data);

          // Check if session is already complete
          if (result.data.session.status === "completed") {
            setIsComplete(true);
          }
        } else {
          setError(result.message || "Failed to load session.");
        }
      } catch (err) {
        console.error("Error fetching session:", err);
        setError("An error occurred while loading the session.");
      } finally {
        setLoading(false);
      }
    };

    if (isLoaded && isSignedIn) {
      fetchSession();
    }
  }, [sessionId, isSignedIn, isLoaded]);

  // Timer for tracking response time
  useEffect(() => {
    if (!sessionData?.conversation.currentQuestion) return;

    startTimeRef.current = Date.now();
    setTimeElapsed(0);

    timerRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setTimeElapsed(elapsed);
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [sessionData?.conversation.currentQuestion?.id]);

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      setError("Please provide an answer before submitting.");
      return;
    }

    if (answer.trim().length < 20) {
      setError("Answer must be at least 20 characters long.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/interview/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          answer: answer.trim(),
          responseTime: timeElapsed,
          maxQuestions: 10,
        }),
      });

      const result = await response.json();

      if (result.success && result.data) {
        // Show evaluation
        setCurrentEvaluation(result.data.evaluation);
        setShowEvaluation(true);

        // Check if interview is complete
        if (result.data.isComplete || !result.data.nextQuestion) {
          setIsComplete(true);
        } else {
          // Update session with next question
          setSessionData((prev) => {
            if (!prev) return null;
            return {
              ...prev,
              session: {
                ...prev.session,
                sessionMetadata: {
                  ...prev.session.sessionMetadata,
                  questionsCompleted: result.data.questionsCompleted,
                },
              },
              conversation: {
                ...prev.conversation,
                currentQuestion: result.data.nextQuestion,
              },
            };
          });
        }

        // Clear answer input
        setAnswer("");
      } else {
        setError(result.message || "Failed to submit answer.");
      }
    } catch (err) {
      console.error("Error submitting answer:", err);
      setError("An error occurred while submitting your answer.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleContinue = () => {
    setShowEvaluation(false);
    setCurrentEvaluation(null);
  };

  const handleEndInterview = async () => {
    if (!confirm("Are you sure you want to end the interview? You'll receive a final report.")) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/interview/end", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });

      const result = await response.json();

      if (result.success) {
        // Redirect to report
        router.push(`/ai/interview/${sessionId}/report`);
      } else {
        setError(result.message || "Failed to end interview.");
        setLoading(false);
      }
    } catch (err) {
      console.error("Error ending interview:", err);
      setError("An error occurred.");
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-500";
      case "medium":
        return "text-yellow-500";
      case "hard":
        return "text-red-500";
      default:
        return "text-muted-foreground";
    }
  };

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 max-w-md text-center">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
          <p className="text-muted-foreground mb-6">Please sign in to continue.</p>
          <button
            onClick={() => router.push("/sign-in")}
            className="gradient-primary text-white rounded-full px-6 py-3 font-semibold"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (error && !sessionData) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 max-w-md text-center">
          <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Error</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <button
            onClick={() => router.push("/ai/interview")}
            className="gradient-primary text-white rounded-full px-6 py-3 font-semibold"
          >
            Back to Setup
          </button>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 max-w-md text-center">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2 gradient-text">Interview Complete!</h2>
          <p className="text-muted-foreground mb-6">
            Great job! Your interview session is complete. View your detailed performance
            report to see how you did.
          </p>
          <button
            onClick={() => router.push(`/ai/interview/${sessionId}/report`)}
            className="gradient-primary text-white rounded-full px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto"
          >
            View Report
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = sessionData?.conversation.currentQuestion;
  const isPressureMode = sessionData?.session.sessionMetadata.isPressureMode || false;
  const timeLimit = currentQuestion?.timeLimit || 60;
  const questionsCompleted = sessionData?.session.sessionMetadata.questionsCompleted || 0;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="glass rounded-2xl p-6 mb-6 border border-border">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">
                {sessionData?.session?.interviewType
                  ? sessionData.session.interviewType.charAt(0).toUpperCase() +
                    sessionData.session.interviewType.slice(1)
                  : "AI"}{" "}
                Interview
              </h1>
              <p className="text-sm text-muted-foreground">
                Session ID: {sessionId.substring(0, 8)}...
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">{questionsCompleted}</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>

              {isPressureMode && (
                <div className="text-center">
                  <div
                    className={`text-2xl font-bold ${
                      timeElapsed > timeLimit ? "text-red-500" : "text-primary"
                    }`}
                  >
                    {formatTime(timeElapsed)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Limit: {formatTime(timeLimit)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Evaluation Feedback Modal */}
        {showEvaluation && currentEvaluation && (
          <div className="glass rounded-2xl p-6 mb-6 border-2 border-primary/30">
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold ${
                  currentEvaluation.score >= 80
                    ? "bg-green-500/20 text-green-500"
                    : currentEvaluation.score >= 60
                    ? "bg-yellow-500/20 text-yellow-500"
                    : "bg-red-500/20 text-red-500"
                }`}
              >
                {currentEvaluation.score}
              </div>
              <div>
                <h3 className="text-xl font-bold">Your Score</h3>
                <p className="text-sm text-muted-foreground">
                  Next difficulty:{" "}
                  {currentEvaluation.nextDifficulty === "harder" ? (
                    <span className="text-red-500 flex items-center gap-1 inline-flex">
                      <TrendingUp className="w-4 h-4" /> Harder
                    </span>
                  ) : currentEvaluation.nextDifficulty === "easier" ? (
                    <span className="text-green-500 flex items-center gap-1 inline-flex">
                      <TrendingDown className="w-4 h-4" /> Easier
                    </span>
                  ) : (
                    <span className="text-muted-foreground flex items-center gap-1 inline-flex">
                      <Minus className="w-4 h-4" /> Same
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Strengths */}
              {currentEvaluation.strengths.length > 0 && (
                <div>
                  <h4 className="font-semibold text-green-500 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    Strengths
                  </h4>
                  <ul className="space-y-1 ml-7">
                    {currentEvaluation.strengths.map((strength, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        • {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Weaknesses */}
              {currentEvaluation.weaknesses.length > 0 && (
                <div>
                  <h4 className="font-semibold text-red-500 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Areas to Improve
                  </h4>
                  <ul className="space-y-1 ml-7">
                    {currentEvaluation.weaknesses.map((weakness, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        • {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Improvements */}
              {currentEvaluation.improvements.length > 0 && (
                <div>
                  <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    Suggestions
                  </h4>
                  <ul className="space-y-1 ml-7">
                    {currentEvaluation.improvements.map((improvement, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        • {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-center">
              <button
                onClick={handleContinue}
                className="gradient-primary text-white rounded-full px-8 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                Continue to Next Question
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Question Display */}
        {!showEvaluation && currentQuestion && (
          <>
            <div className="glass rounded-2xl p-6 mb-6 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      {currentQuestion.category}
                    </span>
                    <span className="text-muted-foreground">•</span>
                    <span className={`text-sm font-medium ${getDifficultyColor(currentQuestion.difficulty)}`}>
                      {currentQuestion.difficulty.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-lg font-medium leading-relaxed whitespace-pre-wrap">
                {currentQuestion.question}
              </p>
            </div>

            {/* Answer Input */}
            <div className="glass rounded-2xl p-6 mb-6 border border-border">
              <label className="block mb-3">
                <span className="font-semibold text-lg mb-2 block">Your Answer</span>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer here... (minimum 20 characters)"
                  className="w-full h-48 px-4 py-3 rounded-xl border-2 border-border bg-background/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none"
                  disabled={submitting}
                />
                <div className="text-xs text-muted-foreground mt-2">
                  {answer.length} characters (min. 20)
                </div>
              </label>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm mt-4">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleSubmitAnswer}
                  disabled={submitting || answer.trim().length < 20}
                  className="flex-1 gradient-primary text-white rounded-full px-6 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Evaluating...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Answer
                    </>
                  )}
                </button>

                <button
                  onClick={handleEndInterview}
                  disabled={submitting}
                  className="px-6 py-3 rounded-full border-2 border-border hover:bg-muted transition-all duration-300 font-semibold"
                >
                  End Interview
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
