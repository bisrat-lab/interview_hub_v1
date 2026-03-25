"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import {
  History,
  Calendar,
  Trophy,
  Clock,
  ChevronRight,
  Filter,
  Loader2,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Play,
} from "lucide-react";
import { getUserSessions } from "@/lib/ai/interviewSimulation";

interface SessionData {
  _id: string;
  interviewType: string;
  difficulty: string;
  status: string;
  startedAt: string;
  completedAt?: string;
  totalDuration: number;
  sessionMetadata: {
    questionsCompleted: number;
    isPressureMode: boolean;
  };
  createdAt: string;
}

export default function InterviewHistoryPage() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();

  const [sessions, setSessions] = useState<SessionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const fetchSessions = async () => {
      if (!isSignedIn) return;

      try {
        setLoading(true);
        setError(null);

        const result = await getUserSessions({
          status: filter === "all" ? undefined : filter,
          limit: 50,
        });

        if (result.success && result.data) {
          setSessions(result.data as any);
        } else {
          setError(
            ("message" in result ? result.message : null) ||
            "Failed to load interview history."
          );
        }
      } catch (err) {
        console.error("Error fetching sessions:", err);
        setError("An error occurred while loading your interview history.");
      } finally {
        setLoading(false);
      }
    };

    if (isLoaded) {
      fetchSessions();
    }
  }, [isSignedIn, isLoaded, filter]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-500 bg-green-500/10 border-green-500/30";
      case "in_progress":
        return "text-blue-500 bg-blue-500/10 border-blue-500/30";
      case "abandoned":
        return "text-red-500 bg-red-500/10 border-red-500/30";
      default:
        return "text-muted-foreground bg-muted/10 border-border";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "in_progress":
        return <Play className="w-4 h-4" />;
      case "abandoned":
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const formatDuration = (seconds: number) => {
    if (seconds === 0) return "N/A";
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins}m`;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hours}h ${remainingMins}m`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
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
          <p className="text-muted-foreground mb-6">
            Please sign in to view your interview history.
          </p>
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

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="glass rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2 gradient-text flex items-center gap-3">
                  <History className="w-8 h-8" />
                  Interview History
                </h1>
                <p className="text-sm text-muted-foreground">
                  View your past interview sessions and performance reports
                </p>
              </div>

              <button
                onClick={() => router.push("/ai/interview")}
                className="gradient-primary text-white rounded-full px-6 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <TrendingUp className="w-5 h-5" />
                New Interview
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-4 mb-6 border border-border">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="w-4 h-4" />
              <span>Filter:</span>
            </div>

            <div className="flex gap-2 flex-wrap">
              {["all", "completed", "in_progress", "abandoned"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    filter === status
                      ? "gradient-primary text-white shadow-md"
                      : "border-2 border-border hover:bg-muted"
                  }`}
                >
                  {status === "all"
                    ? "All Sessions"
                    : status === "in_progress"
                    ? "In Progress"
                    : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sessions List */}
        {error && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 mb-6">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {sessions.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center border border-border">
            <History className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No Interviews Found</h3>
            <p className="text-muted-foreground mb-6">
              {filter === "all"
                ? "You haven't taken any interviews yet. Start your first interview to build your skills!"
                : `No ${filter} interviews found. Try changing the filter.`}
            </p>
            <button
              onClick={() => router.push("/ai/interview")}
              className="gradient-primary text-white rounded-full px-6 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Start Your First Interview
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((session) => (
              <div
                key={session._id}
                className="group glass rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
                onClick={() => {
                  if (session.status === "completed") {
                    router.push(`/ai/interview/${session._id}/report`);
                  } else if (session.status === "in_progress") {
                    router.push(`/ai/interview/${session._id}`);
                  }
                }}
              >
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold capitalize">
                        {session.interviewType.replace("-", " ")} Interview
                      </h3>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                          session.status
                        )}`}
                      >
                        {getStatusIcon(session.status)}
                        {session.status === "in_progress"
                          ? "In Progress"
                          : session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                      </span>

                      {session.sessionMetadata.isPressureMode && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold">
                          <Clock className="w-3 h-3" />
                          Pressure Mode
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(session.createdAt)}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Trophy className="w-4 h-4" />
                        <span>{session.sessionMetadata.questionsCompleted} questions</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{formatDuration(session.totalDuration)}</span>
                      </div>

                      <div className="px-2 py-0.5 rounded bg-muted text-xs font-medium capitalize">
                        {session.difficulty}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {session.status === "completed" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/ai/interview/${session._id}/report`);
                        }}
                        className="px-6 py-2 rounded-full gradient-primary text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
                      >
                        View Report
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}

                    {session.status === "in_progress" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/ai/interview/${session._id}`);
                        }}
                        className="px-6 py-2 rounded-full gradient-primary text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
                      >
                        Continue
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}

                    {session.status === "abandoned" && (
                      <span className="text-sm text-muted-foreground italic">No report available</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {sessions.length > 0 && (
          <div className="glass rounded-2xl p-6 mt-8 border border-border">
            <h3 className="text-lg font-semibold mb-4">Your Progress</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
                <div className="text-3xl font-bold gradient-text mb-1">{sessions.length}</div>
                <div className="text-xs text-muted-foreground">Total Sessions</div>
              </div>

              <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
                <div className="text-3xl font-bold text-green-500 mb-1">
                  {sessions.filter((s) => s.status === "completed").length}
                </div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>

              <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
                <div className="text-3xl font-bold text-blue-500 mb-1">
                  {sessions.filter((s) => s.status === "in_progress").length}
                </div>
                <div className="text-xs text-muted-foreground">In Progress</div>
              </div>

              <div className="text-center p-4 rounded-xl bg-background/50 border border-border">
                <div className="text-3xl font-bold gradient-text mb-1">
                  {sessions.reduce((sum, s) => sum + s.sessionMetadata.questionsCompleted, 0)}
                </div>
                <div className="text-xs text-muted-foreground">Questions Answered</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
