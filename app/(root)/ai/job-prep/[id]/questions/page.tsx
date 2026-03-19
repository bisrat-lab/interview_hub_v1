import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import JobPrepSession from "@/lib/models/jobPrep.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepStepNav from "@/components/ai/JobPrepStepNav";
import QuestionCard from "@/components/ai/QuestionCard";
import { Button } from "@/components/ui/button";
import { MessageSquare, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";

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

export default async function QuestionsPage({ params }: PageProps) {
  const { id } = await params;
  const { userId } = await getCurrentUserRole();

  if (!userId || typeof userId !== "string") {
    redirect("/sign-in");
  }

  const session = await getJobPrepSession(id, userId as string);

  if (!session) {
    redirect("/ai/job-prep");
  }

  const interviewQuestions = session.interviewQuestions || [];
  const resumeQuestions = session.resumeQuestions || [];
  const allQuestions = [...interviewQuestions, ...resumeQuestions];

  const progress = session.progress || {
    questionsPracticed: [],
    challengesCompleted: [],
    studyPlanDaysCompleted: [],
    currentStep: 4,
  };

  const practicedCount = progress.questionsPracticed?.length || 0;
  const progressPercentage = Math.round(
    (practicedCount / allQuestions.length) * 100
  );

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link href="/ai/job-prep" className="hover:text-primary">
            AI Job Prep
          </Link>
          <span>/</span>
          <Link
            href={`/ai/job-prep/${id}/overview`}
            className="hover:text-primary"
          >
            Overview
          </Link>
          <span>/</span>
          <span className="text-foreground">Interview Questions</span>
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-primary" />
              Interview Questions
            </h1>
            <p className="text-muted-foreground">
              Practice {allQuestions.length} interview questions tailored to the
              job role
            </p>
          </div>
        </div>
      </div>

      {/* Step Navigation */}
      <JobPrepStepNav
        sessionId={id}
        currentStep={progress.currentStep}
        sessionData={session}
        viewMode={session.viewMode || "step-by-step"}
      />

      {/* Progress Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <MessageSquare className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">
              {allQuestions.length}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Total Questions
          </h3>
        </div>

        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-green-500" />
            <span className="text-2xl font-bold text-foreground">
              {practicedCount}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Practiced
          </h3>
        </div>

        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: `conic-gradient(#3b82f6 ${progressPercentage}%, #e5e7eb ${progressPercentage}%)`,
              }}
            >
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center">
                <span className="text-sm font-bold text-foreground">
                  {progressPercentage}%
                </span>
              </div>
            </div>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Progress
          </h3>
        </div>
      </div>

      {/* Interview Questions */}
      {interviewQuestions.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Technical & Behavioral Questions
          </h2>
          <div className="space-y-4">
            {interviewQuestions.map((question: any, index: number) => (
              <QuestionCard
                key={index}
                index={index}
                question={question.question}
                expectedAnswer={question.expectedAnswer}
                category={question.category}
                difficulty={question.difficulty}
                isPracticed={progress.questionsPracticed?.includes(index)}
                sessionId={id}
                questionType="interview"
              />
            ))}
          </div>
        </div>
      )}

      {/* Resume-Based Questions */}
      {resumeQuestions.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Resume-Based Questions
          </h2>
          <div className="space-y-4">
            {resumeQuestions.map((question: any, index: number) => (
              <QuestionCard
                key={`resume-${index}`}
                index={interviewQuestions.length + index}
                question={question.question}
                category={question.category}
                relatedProject={question.relatedProject}
                isPracticed={progress.questionsPracticed?.includes(
                  interviewQuestions.length + index
                )}
                sessionId={id}
                questionType="resume"
              />
            ))}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8">
        <Link href={`/ai/job-prep/${id}/overview`}>
          <Button variant="outline">Back to Overview</Button>
        </Link>
        {session.codingChallenges && session.codingChallenges.length > 0 ? (
          <Link href={`/ai/job-prep/${id}/challenges`}>
            <Button className="gradient-primary text-white">
              Continue to Challenges
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        ) : (
          <Link href={`/ai/job-prep/${id}/study-plan`}>
            <Button className="gradient-primary text-white">
              Continue to Study Plan
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
