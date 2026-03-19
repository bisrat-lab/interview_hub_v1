import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import JobPrepSession from "@/lib/models/jobPrep.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepStepNav from "@/components/ai/JobPrepStepNav";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Target,
  TrendingUp,
  AlertCircle,
  AlertTriangle,
  Info,
  FileEdit,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import {
  calculateResumeScore,
  getSeverityColor,
  getWeaknessIcon,
  getWeaknessLabel,
  groupByWeaknessType,
} from "@/lib/utils/resumeScore";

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

const getSkillStatusColor = (status: string) => {
  switch (status) {
    case "strong":
      return "text-green-600 bg-green-100 dark:bg-green-950 dark:text-green-400 border-green-300";
    case "missing":
      return "text-red-600 bg-red-100 dark:bg-red-950 dark:text-red-400 border-red-300";
    case "weak":
      return "text-yellow-600 bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-400 border-yellow-300";
    default:
      return "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400 border-gray-300";
  }
};

export default async function ResumeAnalysisPage({ params }: PageProps) {
  const { id } = await params;
  const { userId } = await getCurrentUserRole();

  if (!userId || typeof userId !== "string") {
    redirect("/sign-in");
  }

  const session = await getJobPrepSession(id, userId as string);

  if (!session) {
    redirect("/ai/job-prep");
  }

  // Check if resume analysis is available
  const hasResume = !!(session.resumeText || session.resumeId);
  if (!hasResume) {
    redirect(`/ai/job-prep/${id}/overview`);
  }

  const skillGaps = session.skillGaps || [];
  const scoreData = calculateResumeScore(skillGaps);
  const groupedGaps = groupByWeaknessType(skillGaps);
  const hasWeaknesses = skillGaps.some((gap: any) => gap.weaknessType);

  const progress = session.progress || {
    questionsPracticed: [],
    challengesCompleted: [],
    studyPlanDaysCompleted: [],
    currentStep: 2,
  };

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
          <span className="text-foreground">Resume Analysis</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Resume Analysis
        </h1>
        <p className="text-muted-foreground">
          Detailed analysis of your resume compared to the job requirements
        </p>
      </div>

      {/* Step Navigation */}
      <JobPrepStepNav
        sessionId={id}
        currentStep={progress.currentStep}
        sessionData={session}
        viewMode={session.viewMode || "step-by-step"}
      />

      {/* Resume Strength Score */}
      <div className="glass rounded-xl p-6 border-2 border-border/50 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-1 flex items-center gap-2">
              <Target className="w-6 h-6 text-primary" />
              Resume Strength Score
            </h2>
            <p className="text-sm text-muted-foreground">
              {scoreData.description}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p
                className={`text-5xl font-bold ${
                  scoreData.color === "green"
                    ? "text-green-600 dark:text-green-400"
                    : scoreData.color === "blue"
                    ? "text-blue-600 dark:text-blue-400"
                    : scoreData.color === "yellow"
                    ? "text-yellow-600 dark:text-yellow-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {scoreData.score}
              </p>
              <p className="text-xs text-muted-foreground uppercase font-semibold">
                {scoreData.rating}
              </p>
            </div>
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center ${
                scoreData.color === "green"
                  ? "bg-green-100 dark:bg-green-950"
                  : scoreData.color === "blue"
                  ? "bg-blue-100 dark:bg-blue-950"
                  : scoreData.color === "yellow"
                  ? "bg-yellow-100 dark:bg-yellow-950"
                  : "bg-red-100 dark:bg-red-950"
              }`}
            >
              <TrendingUp
                className={`w-10 h-10 ${
                  scoreData.color === "green"
                    ? "text-green-600 dark:text-green-400"
                    : scoreData.color === "blue"
                    ? "text-blue-600 dark:text-blue-400"
                    : scoreData.color === "yellow"
                    ? "text-yellow-600 dark:text-yellow-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              />
            </div>
          </div>
        </div>

        {/* CTA for Tailored Resume */}
        {scoreData.score < 85 && (
          <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-2">
                  <FileEdit className="w-4 h-4" />
                  Want to improve your resume?
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Generate an AI-optimized version of your resume tailored
                  specifically for this job posting.
                </p>
              </div>
              <Link href={`/ai/job-prep/${id}/tailored-resume`}>
                <Button size="sm" className="gradient-primary text-white shrink-0">
                  Generate Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Weakness Analysis */}
      <div className="glass rounded-xl p-6 border-2 border-border/50">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Detailed Weakness Analysis
        </h2>

        {!hasWeaknesses ? (
          // Fallback to simple list if no weakness types
          <div className="space-y-3">
            {skillGaps.map((gap: any, index: number) => (
              <div
                key={index}
                className={`surface-2 rounded-xl p-4 border-2 ${getSkillStatusColor(
                  gap.status
                )} transition-all duration-200`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {gap.skill}
                  </h3>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold uppercase ${getSkillStatusColor(
                      gap.status
                    )}`}
                  >
                    {gap.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {gap.recommendation}
                </p>
              </div>
            ))}
          </div>
        ) : (
          // Tabbed weakness view
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All ({skillGaps.length})</TabsTrigger>
              <TabsTrigger value="keyword">
                {getWeaknessIcon("keyword")} Keywords (
                {groupedGaps.keyword.length})
              </TabsTrigger>
              <TabsTrigger value="formatting">
                {getWeaknessIcon("formatting")} Format (
                {groupedGaps.formatting.length})
              </TabsTrigger>
              <TabsTrigger value="experience">
                {getWeaknessIcon("experience")} Experience (
                {groupedGaps.experience.length})
              </TabsTrigger>
              <TabsTrigger value="ats">
                {getWeaknessIcon("ats")} ATS ({groupedGaps.ats.length})
              </TabsTrigger>
            </TabsList>

            {/* All Tab */}
            <TabsContent value="all" className="space-y-3 mt-4">
              {skillGaps.map((gap: any, index: number) => (
                <div
                  key={index}
                  className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-semibold text-foreground">
                        {gap.weaknessType &&
                          `${getWeaknessIcon(gap.weaknessType)} `}
                        {gap.skill}
                      </h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-semibold uppercase ${getSkillStatusColor(
                          gap.status
                        )}`}
                      >
                        {gap.status}
                      </span>
                      {gap.severity && (
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium border ${getSeverityColor(
                            gap.severity
                          )}`}
                        >
                          {gap.severity === "critical" && (
                            <AlertCircle className="w-3 h-3 inline mr-1" />
                          )}
                          {gap.severity === "moderate" && (
                            <AlertTriangle className="w-3 h-3 inline mr-1" />
                          )}
                          {gap.severity === "minor" && (
                            <Info className="w-3 h-3 inline mr-1" />
                          )}
                          {gap.severity}
                        </span>
                      )}
                      {gap.weaknessType && (
                        <span className="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary font-medium">
                          {getWeaknessLabel(gap.weaknessType)}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {gap.recommendation}
                  </p>
                  {gap.resumeContext && (
                    <div className="mt-3 pt-3 border-t border-border/20">
                      <p className="text-xs font-semibold text-muted-foreground mb-1">
                        Context:
                      </p>
                      <p className="text-xs text-muted-foreground italic">
                        {gap.resumeContext}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </TabsContent>

            {/* Individual Weakness Type Tabs */}
            {(["keyword", "formatting", "experience", "ats"] as const).map((type) => (
              <TabsContent key={type} value={type} className="space-y-3 mt-4">
                {groupedGaps[type].length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">
                      No {getWeaknessLabel(type)} issues found
                    </p>
                  </div>
                ) : (
                  groupedGaps[type].map((gap: any, index: number) => (
                    <div
                      key={index}
                      className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-semibold text-foreground">
                            {getWeaknessIcon(type)} {gap.skill}
                          </h3>
                          {gap.severity && (
                            <span
                              className={`text-xs px-2 py-1 rounded-full font-medium border ${getSeverityColor(
                                gap.severity
                              )}`}
                            >
                              {gap.severity === "critical" && (
                                <AlertCircle className="w-3 h-3 inline mr-1" />
                              )}
                              {gap.severity === "moderate" && (
                                <AlertTriangle className="w-3 h-3 inline mr-1" />
                              )}
                              {gap.severity === "minor" && (
                                <Info className="w-3 h-3 inline mr-1" />
                              )}
                              {gap.severity}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {gap.recommendation}
                      </p>
                      {gap.resumeContext && (
                        <div className="mt-3 pt-3 border-t border-border/20">
                          <p className="text-xs font-semibold text-muted-foreground mb-1">
                            Context:
                          </p>
                          <p className="text-xs text-muted-foreground italic">
                            {gap.resumeContext}
                          </p>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </TabsContent>
            ))}
          </Tabs>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8">
        <Link href={`/ai/job-prep/${id}/overview`}>
          <Button variant="outline">Back to Overview</Button>
        </Link>
        <Link href={`/ai/job-prep/${id}/tailored-resume`}>
          <Button className="gradient-primary text-white">
            Generate Tailored Resume
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
