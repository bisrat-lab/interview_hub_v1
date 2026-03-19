import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import JobPrepSession from "@/lib/models/jobPrep.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepStepNav from "@/components/ai/JobPrepStepNav";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Briefcase,
  FileText,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { calculateResumeScore } from "@/lib/utils/resumeScore";

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getJobPrepSession(sessionId: string, userId: string) {
  await connectToDatabase();

  const session = await JobPrepSession.findOne({
    _id: sessionId,
    userId: userId,
  })
    .populate("resumeId", "name")
    .lean() as any;

  if (!session) {
    return null;
  }

  return {
    ...session,
    _id: session._id?.toString() || "",
    userId: session.userId?.toString() || "",
    resumeId: session.resumeId?._id?.toString() || null,
    resumeName: session.resumeId?.name || null,
    createdAt: session.createdAt?.toISOString() || "",
    updatedAt: session.updatedAt?.toISOString() || "",
    generatedAt: session.generatedAt?.toISOString() || null,
  };
}

export default async function JobPrepOverviewPage({ params }: PageProps) {
  const { id } = await params;
  const { userId } = await getCurrentUserRole();

  if (!userId || typeof userId !== "string") {
    redirect("/sign-in");
  }

  const session = await getJobPrepSession(id, userId as string);

  if (!session) {
    redirect("/ai/job-prep");
  }

  // Calculate stats
  const hasResume = !!(session.resumeText || session.resumeId);
  const resumeScore = hasResume
    ? calculateResumeScore(session.skillGaps || [])
    : null;
  const skillsCount = session.extractedSkills?.length || 0;
  const questionsCount = session.interviewQuestions?.length || 0;
  const resumeQuestionsCount = session.resumeQuestions?.length || 0;
  const challengesCount = session.codingChallenges?.length || 0;
  const preparationDays = session.preparationPlan?.length || 0;

  // Progress stats
  const progress = session.progress || {
    questionsPracticed: [],
    challengesCompleted: [],
    studyPlanDaysCompleted: [],
    currentStep: 1,
  };

  const questionsPracticedCount = progress.questionsPracticed?.length || 0;
  const challengesCompletedCount = progress.challengesCompleted?.length || 0;
  const daysCompletedCount = progress.studyPlanDaysCompleted?.length || 0;

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link href="/ai/job-prep" className="hover:text-primary">
            AI Job Prep
          </Link>
          <span>/</span>
          <span className="text-foreground">Session Overview</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Job Prep Dashboard
        </h1>
        <p className="text-muted-foreground">
          {session.jobRole || "Job Position"} · Created{" "}
          {new Date(session.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Step Navigation */}
      <JobPrepStepNav
        sessionId={id}
        currentStep={progress.currentStep}
        sessionData={session}
        viewMode={session.viewMode || "step-by-step"}
      />

      {/* Job Description Summary */}
      <div className="glass rounded-xl p-6 border border-border/50 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground mb-2">
              Job Description
            </h2>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {session.jobDescription}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {session.extractedSkills?.slice(0, 10).map((skill: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
              {skillsCount > 10 && (
                <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                  +{skillsCount - 10} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Skills Extracted */}
        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">
              {skillsCount}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Skills Identified
          </h3>
        </div>

        {/* Resume Score */}
        {hasResume && resumeScore && (
          <div className="glass rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <FileText
                className="w-8 h-8"
                style={{ color: resumeScore.color }}
              />
              <span
                className="text-2xl font-bold"
                style={{ color: resumeScore.color }}
              >
                {resumeScore.score}
              </span>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">
              Resume Score
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              {resumeScore.rating}
            </p>
          </div>
        )}

        {/* Interview Questions */}
        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-foreground">
              {questionsCount + resumeQuestionsCount}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Interview Questions
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {questionsPracticedCount} practiced
          </p>
        </div>

        {/* Coding Challenges */}
        {challengesCount > 0 && (
          <div className="glass rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <span className="text-2xl font-bold text-foreground">
                {challengesCount}
              </span>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">
              Coding Challenges
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              {challengesCompletedCount} completed
            </p>
          </div>
        )}

        {/* Study Plan */}
        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-purple-500" />
            <span className="text-2xl font-bold text-foreground">
              {preparationDays}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Study Plan Days
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {daysCompletedCount} completed
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass rounded-xl p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Next Steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Resume Analysis */}
          {hasResume && (
            <Link href={`/ai/job-prep/${id}/resume-analysis`}>
              <Button
                variant="outline"
                className="w-full h-auto py-4 flex flex-col items-start gap-2 hover:border-primary/50"
              >
                <div className="flex items-center gap-2 w-full">
                  <FileText className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Analyze Resume</span>
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </div>
                <p className="text-xs text-muted-foreground text-left">
                  Review resume weaknesses and get optimization suggestions
                </p>
              </Button>
            </Link>
          )}

          {/* Interview Questions */}
          <Link href={`/ai/job-prep/${id}/questions`}>
            <Button
              variant="outline"
              className="w-full h-auto py-4 flex flex-col items-start gap-2 hover:border-primary/50"
            >
              <div className="flex items-center gap-2 w-full">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                <span className="font-semibold">Practice Questions</span>
                <ArrowRight className="w-4 h-4 ml-auto" />
              </div>
              <p className="text-xs text-muted-foreground text-left">
                Prepare for {questionsCount + resumeQuestionsCount} interview
                questions
              </p>
            </Button>
          </Link>

          {/* Study Plan */}
          <Link href={`/ai/job-prep/${id}/study-plan`}>
            <Button
              variant="outline"
              className="w-full h-auto py-4 flex flex-col items-start gap-2 hover:border-primary/50"
            >
              <div className="flex items-center gap-2 w-full">
                <Clock className="w-5 h-5 text-purple-500" />
                <span className="font-semibold">View Study Plan</span>
                <ArrowRight className="w-4 h-4 ml-auto" />
              </div>
              <p className="text-xs text-muted-foreground text-left">
                Follow your {preparationDays}-day preparation roadmap
              </p>
            </Button>
          </Link>
        </div>

        {/* Resume Weakness Alert */}
        {hasResume && resumeScore && resumeScore.score < 70 && (
          <div className="mt-4 p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-orange-900 dark:text-orange-100 mb-1">
                  Improve Your Resume
                </h3>
                <p className="text-xs text-orange-700 dark:text-orange-300 mb-3">
                  Your resume score is {resumeScore.score}/100. Consider
                  generating a tailored resume optimized for this job to
                  increase your chances.
                </p>
                <Link href={`/ai/job-prep/${id}/tailored-resume`}>
                  <Button size="sm" className="gradient-primary text-white">
                    Generate Tailored Resume
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
