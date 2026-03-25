"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import {
  MessageSquare,
  Zap,
  Clock,
  Target,
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { getUserCreditsAction } from "@/lib/billing/getUserCreditsAction";

export default function AIInterviewSetupPage() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();

  const [credits, setCredits] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [interviewType, setInterviewType] = useState<
    "technical" | "behavioral" | "pressure" | "live-coding"
  >("technical");
  const [difficulty, setDifficulty] = useState<
    "adaptive" | "easy" | "medium" | "hard"
  >("adaptive");
  const [isPressureMode, setIsPressureMode] = useState(false);

  const CREDIT_COST = 5;

  // Fetch user credits
  useEffect(() => {
    const fetchCredits = async () => {
      if (!isSignedIn) return;
      try {
        const result = await getUserCreditsAction();
        if (result.success) {
          setCredits(result.data?.total || 0);
        }
      } catch (err) {
        console.error("Error fetching credits:", err);
      }
    };

    if (isLoaded) {
      fetchCredits();
    }
  }, [isSignedIn, isLoaded]);

  const handleStartInterview = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    if (jobDescription.trim().length < 50) {
      setError("Job description should be at least 50 characters.");
      return;
    }

    if (credits !== null && credits < CREDIT_COST) {
      setError(`Insufficient credits. You need ${CREDIT_COST} credits to start an interview.`);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/interview/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription: jobDescription.trim(),
          resumeText: resumeText.trim() || undefined,
          interviewType,
          difficulty,
          isPressureMode,
        }),
      });

      const result = await response.json();

      if (result.success && result.data?.sessionId) {
        // Redirect to interview session page
        router.push(`/ai/interview/${result.data.sessionId}`);
      } else {
        setError(result.message || "Failed to start interview. Please try again.");
        setLoading(false);
      }
    } catch (err: any) {
      console.error("Error starting interview:", err);
      setError("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  if (!isLoaded) {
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
          <p className="text-muted-foreground mb-6">
            Please sign in to access AI Interview Simulation.
          </p>
          <button
            onClick={() => router.push("/sign-in")}
            className="gradient-primary text-white rounded-full px-6 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Background Elements */}
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />

        <div className="container max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">AI Interview Simulation</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Practice with AI-Powered Interviews
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              Simulate real interview scenarios with adaptive AI. Get instant feedback,
              improve your skills, and ace your next interview.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Smart Follow-up Questions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Instant Evaluation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Detailed Report</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="container max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <form onSubmit={handleStartInterview} className="space-y-8">
          {/* Credit Display */}
          <div className="glass rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">Credit Cost</h3>
                <p className="text-sm text-muted-foreground">
                  This interview simulation costs {CREDIT_COST} credits
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold gradient-text">{CREDIT_COST}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Your balance:{" "}
                  <span className={credits !== null && credits >= CREDIT_COST ? "text-green-500 font-semibold" : "text-red-500 font-semibold"}>
                    {credits !== null ? credits : "..."}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="glass rounded-2xl p-6 border border-border">
            <label className="block mb-3">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-primary" />
                <span className="font-semibold text-lg">Job Description</span>
                <span className="text-red-500">*</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Paste the job description you're preparing for. AI will tailor questions to match the role.
              </p>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job description here..."
                className="w-full h-40 px-4 py-3 rounded-xl border-2 border-border bg-background/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none"
                required
              />
              <div className="text-xs text-muted-foreground mt-2">
                {jobDescription.length} characters (min. 50)
              </div>
            </label>
          </div>

          {/* Resume Text (Optional) */}
          <div className="glass rounded-2xl p-6 border border-border">
            <label className="block mb-3">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                <span className="font-semibold text-lg">Your Resume</span>
                <span className="text-xs text-muted-foreground">(Optional)</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Paste your resume text to get personalized questions about your experience.
              </p>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text here (optional)..."
                className="w-full h-32 px-4 py-3 rounded-xl border-2 border-border bg-background/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none"
              />
            </label>
          </div>

          {/* Interview Settings */}
          <div className="glass rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Interview Settings
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Interview Type */}
              <div>
                <label className="block mb-2 text-sm font-medium">
                  Interview Type
                </label>
                <select
                  value={interviewType}
                  onChange={(e) =>
                    setInterviewType(
                      e.target.value as "technical" | "behavioral" | "pressure" | "live-coding"
                    )
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                >
                  <option value="technical">Technical Interview</option>
                  <option value="behavioral">Behavioral Interview</option>
                  <option value="pressure">Pressure Mode</option>
                  <option value="live-coding">Mock Live Coding</option>
                </select>
              </div>

              {/* Difficulty */}
              <div>
                <label className="block mb-2 text-sm font-medium">
                  Difficulty Level
                </label>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(
                      e.target.value as "adaptive" | "easy" | "medium" | "hard"
                    )
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                >
                  <option value="adaptive">Adaptive (Recommended)</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            {/* Pressure Mode Toggle */}
            <div className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-background/50 border border-border">
              <input
                type="checkbox"
                id="pressureMode"
                checked={isPressureMode}
                onChange={(e) => setIsPressureMode(e.target.checked)}
                className="w-5 h-5 rounded border-2 border-border text-primary focus:ring-2 focus:ring-primary/20"
              />
              <label htmlFor="pressureMode" className="flex items-center gap-2 cursor-pointer flex-1">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium">Enable Pressure Mode</div>
                  <div className="text-xs text-muted-foreground">
                    60-second timer per question with score penalties for overtime
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading || (credits !== null && credits < CREDIT_COST)}
              className="group gradient-primary text-white rounded-full px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Starting Interview...
                </>
              ) : (
                <>
                  Start Interview
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </div>

          {credits !== null && credits < CREDIT_COST && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-3">
                You need {CREDIT_COST - credits} more credits to start an interview
              </p>
              <button
                type="button"
                onClick={() => router.push("/pricing")}
                className="text-primary hover:underline font-medium text-sm"
              >
                Purchase Credits
              </button>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
