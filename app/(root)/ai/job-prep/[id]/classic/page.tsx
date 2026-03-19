import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getJobPrepSession } from "@/lib/ai/jobPrep";
import JobPrepResults from "@/components/ai/JobPrepResults";
import JobPrepStepNav from "@/components/ai/JobPrepStepNav";
import { ArrowLeft, List } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const result = await getJobPrepSession(id);

  if (!result.success || !result.data) {
    return {
      title: "Session Not Found | DevVlt Interview Hub",
    };
  }

  return {
    title: `${
      result.data.jobRole || "Job"
    } Interview Prep (Classic View) | DevVlt Interview Hub`,
    description:
      "AI-generated interview preparation with targeted questions, coding challenges, and skill analysis.",
  };
}

export default async function ClassicViewPage({ params }: PageProps) {
  const { id } = await params;
  const result = await getJobPrepSession(id);

  // Handle errors
  if (!result.success) {
    if (result.message?.includes("permission")) {
      redirect("/ai/job-prep");
    }
    notFound();
  }

  const session = result.data!;

  // Handle pending or failed sessions
  if (session.status === "pending") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
          <h2 className="text-2xl font-bold text-foreground">
            Generating Your Interview Prep...
          </h2>
          <p className="text-muted-foreground">This may take 10-30 seconds</p>
          <Button asChild variant="outline" className="mt-4">
            <Link href="/ai/job-prep/history">View Other Sessions</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (session.status === "failed") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950 flex items-center justify-center mx-auto">
            <span className="text-3xl">❌</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Generation Failed
          </h2>
          <p className="text-muted-foreground">
            We encountered an error while generating your interview preparation.
            Please try again.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/ai/job-prep">Try Again</Link>
            </Button>
            <Button asChild>
              <Link href="/ai/job-prep/history">View History</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (date: string | Date | undefined) => {
    if (!date) return "Unknown";
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const progress = session.progress || {
    questionsPracticed: [],
    challengesCompleted: [],
    studyPlanDaysCompleted: [],
    currentStep: 1,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <div className="container max-w-7xl mx-auto py-8 px-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="sm" asChild>
            <Link href="/ai/job-prep/history">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to History
            </Link>
          </Button>
        </div>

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
            <span className="text-foreground">Classic View</span>
          </div>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
                <List className="w-9 h-9 text-primary" />
                {session.jobRole || "Interview Preparation"}
              </h1>
              <p className="text-muted-foreground mb-2">
                All-in-one view of your interview preparation materials
              </p>
              <p className="text-sm text-muted-foreground">
                Generated on {formatDate(session.generatedAt || session.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Step Navigation */}
        <JobPrepStepNav
          sessionId={id}
          currentStep={progress.currentStep}
          sessionData={session}
          viewMode="classic"
        />

        {/* Results */}
        <div className="mt-8">
          <JobPrepResults
            extractedSkills={session.extractedSkills || []}
            interviewQuestions={session.interviewQuestions || []}
            codingChallenges={session.codingChallenges || []}
            skillGaps={session.skillGaps || []}
            preparationPlan={session.preparationPlan || []}
            resumeQuestions={session.resumeQuestions || []}
          />
        </div>
      </div>
    </div>
  );
}
