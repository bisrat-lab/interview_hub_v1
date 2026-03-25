"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import {
  Trophy,
  TrendingUp,
  Target,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  BarChart3,
  Clock,
  Brain,
  ArrowLeft,
  Loader2,
  XCircle,
  Download,
} from "lucide-react";

interface ReportData {
  _id: string;
  sessionId: string;
  overallScore: number;
  breakdown: {
    communication: number;
    technicalKnowledge: number;
    problemSolving: number;
    depth: number;
    presentation: number;
  };
  categoryScores: Array<{
    category: string;
    score: number;
    questionsAnswered: number;
    averageResponseTime: number;
  }>;
  performanceTimeline: Array<{
    questionIndex: number;
    score: number;
    difficulty: string;
    category: string;
    timestamp: string;
  }>;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  topPerformingAreas: string[];
  areasForImprovement: string[];
  interviewSummary: {
    totalQuestions: number;
    questionsAnswered: number;
    averageScore: number;
    averageResponseTime: number;
    difficultyDistribution: {
      easy: number;
      medium: number;
      hard: number;
    };
  };
  generatedAt: string;
}

export default function InterviewReportPage() {
  const router = useRouter();
  const params = useParams();
  const { isSignedIn, isLoaded } = useAuth();
  const sessionId = params.id as string;

  const [report, setReport] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReport = async () => {
      if (!sessionId) return;

      try {
        setLoading(true);
        const response = await fetch(`/api/interview/report/${sessionId}`);
        const result = await response.json();

        if (result.success && result.data) {
          setReport(result.data);
        } else {
          setError(result.message || "Failed to load report.");
        }
      } catch (err) {
        console.error("Error fetching report:", err);
        setError("An error occurred while loading the report.");
      } finally {
        setLoading(false);
      }
    };

    if (isLoaded && isSignedIn) {
      fetchReport();
    }
  }, [sessionId, isSignedIn, isLoaded]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-green-500/20 border-green-500/30";
    if (score >= 60) return "bg-yellow-500/20 border-yellow-500/30";
    return "bg-red-500/20 border-red-500/30";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Very Good";
    if (score >= 70) return "Good";
    if (score >= 60) return "Average";
    if (score >= 50) return "Below Average";
    return "Needs Improvement";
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
          <p className="text-muted-foreground mb-6">Please sign in to view your report.</p>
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

  if (error || !report) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 max-w-md text-center">
          <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Error</h2>
          <p className="text-muted-foreground mb-6">
            {error || "Report not found. Please complete the interview first."}
          </p>
          <button
            onClick={() => router.push("/ai/interview")}
            className="gradient-primary text-white rounded-full px-6 py-3 font-semibold"
          >
            Back to Interviews
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-200 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="glass rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2 gradient-text">Interview Report</h1>
                <p className="text-sm text-muted-foreground">
                  Generated on {new Date(report.generatedAt).toLocaleDateString()}
                </p>
              </div>

              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-border hover:bg-muted transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Overall Score */}
        <div className={`glass rounded-2xl p-8 mb-6 border-2 ${getScoreBgColor(report.overallScore)}`}>
          <div className="text-center">
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <div className="text-6xl font-bold gradient-text mb-2">{report.overallScore}</div>
            <div className="text-xl font-semibold text-muted-foreground mb-1">
              {getScoreLabel(report.overallScore)}
            </div>
            <div className="text-sm text-muted-foreground">Overall Performance Score</div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="glass rounded-2xl p-6 mb-6 border border-border">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            Score Breakdown
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.entries(report.breakdown).map(([key, value]) => (
              <div key={key} className="text-center p-4 rounded-xl bg-background/50 border border-border">
                <div className={`text-2xl font-bold mb-1 ${getScoreColor(value)}`}>{value}</div>
                <div className="text-xs text-muted-foreground capitalize">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Performance */}
        <div className="glass rounded-2xl p-6 mb-6 border border-border">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            Category Performance
          </h2>

          <div className="space-y-4">
            {report.categoryScores.map((category) => (
              <div key={category.category} className="p-4 rounded-xl bg-background/50 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-semibold">{category.category}</div>
                    <div className="text-xs text-muted-foreground">
                      {category.questionsAnswered} question
                      {category.questionsAnswered !== 1 ? "s" : ""} • Avg. {category.averageResponseTime}s
                    </div>
                  </div>
                  <div className={`text-2xl font-bold ${getScoreColor(category.score)}`}>
                    {category.score}
                  </div>
                </div>

                <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      category.score >= 80
                        ? "bg-green-500"
                        : category.score >= 60
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${category.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Strengths */}
          <div className="glass rounded-2xl p-6 border border-border">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-500">
              <CheckCircle2 className="w-6 h-6" />
              Top Strengths
            </h2>

            <ul className="space-y-3">
              {report.strengths.map((strength, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="glass rounded-2xl p-6 border border-border">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-500">
              <AlertCircle className="w-6 h-6" />
              Areas to Improve
            </h2>

            <ul className="space-y-3">
              {report.weaknesses.map((weakness, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="glass rounded-2xl p-6 mb-6 border border-border">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-primary" />
            AI-Powered Recommendations
          </h2>

          <div className="space-y-3">
            {report.recommendations.map((recommendation, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold">
                  {idx + 1}
                </div>
                <p className="text-sm text-muted-foreground flex-1 pt-1">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Areas */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Top Performing */}
          {report.topPerformingAreas.length > 0 && (
            <div className="glass rounded-2xl p-6 border border-border">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-500">
                <TrendingUp className="w-6 h-6" />
                Top Performing Areas
              </h2>

              <ul className="space-y-2">
                {report.topPerformingAreas.map((area, idx) => (
                  <li
                    key={idx}
                    className="px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-sm font-medium"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Need Improvement */}
          {report.areasForImprovement.length > 0 && (
            <div className="glass rounded-2xl p-6 border border-border">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-500">
                <Brain className="w-6 h-6" />
                Focus Areas
              </h2>

              <ul className="space-y-2">
                {report.areasForImprovement.map((area, idx) => (
                  <li
                    key={idx}
                    className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-sm font-medium"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Interview Summary */}
        <div className="glass rounded-2xl p-6 border border-border">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary" />
            Interview Summary
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
              <div className="text-3xl font-bold gradient-text mb-1">
                {report.interviewSummary.totalQuestions}
              </div>
              <div className="text-xs text-muted-foreground">Total Questions</div>
            </div>

            <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
              <div className="text-3xl font-bold gradient-text mb-1">
                {report.interviewSummary.averageScore}
              </div>
              <div className="text-xs text-muted-foreground">Avg. Score</div>
            </div>

            <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
              <div className="text-3xl font-bold gradient-text mb-1">
                {report.interviewSummary.averageResponseTime}s
              </div>
              <div className="text-xs text-muted-foreground">Avg. Time</div>
            </div>

            <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
              <div className="text-sm text-muted-foreground mb-2">Difficulty Mix</div>
              <div className="flex gap-2 justify-center text-xs">
                <span className="text-green-500 font-semibold">
                  E:{report.interviewSummary.difficultyDistribution.easy}
                </span>
                <span className="text-yellow-500 font-semibold">
                  M:{report.interviewSummary.difficultyDistribution.medium}
                </span>
                <span className="text-red-500 font-semibold">
                  H:{report.interviewSummary.difficultyDistribution.hard}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mt-8">
          <button
            onClick={() => router.push("/ai/interview")}
            className="gradient-primary text-white rounded-full px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Start New Interview
          </button>

          <button
            onClick={() => router.push("/ai/interview/history")}
            className="px-8 py-4 rounded-full border-2 border-border hover:bg-muted transition-all duration-300 font-semibold"
          >
            View History
          </button>
        </div>
      </div>
    </div>
  );
}
