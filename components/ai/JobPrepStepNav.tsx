"use client";

import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileSearch,
  FileEdit,
  MessageSquare,
  Code,
  Calendar,
  List,
  CheckCircle2,
  Circle,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Step {
  id: string;
  label: string;
  icon: any;
  path: string;
  isOptional?: boolean;
  showWhen?: (sessionData: any) => boolean;
}

interface JobPrepStepNavProps {
  sessionId: string;
  currentStep: number;
  sessionData: any; // Full session data to determine which steps to show
  viewMode: "step-by-step" | "classic";
}

export default function JobPrepStepNav({
  sessionId,
  currentStep,
  sessionData,
  viewMode,
}: JobPrepStepNavProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Define all possible steps
  const allSteps: Step[] = [
    {
      id: "overview",
      label: "Overview",
      icon: LayoutDashboard,
      path: `/ai/job-prep/${sessionId}/overview`,
    },
    {
      id: "resume-analysis",
      label: "Resume Analysis",
      icon: FileSearch,
      path: `/ai/job-prep/${sessionId}/resume-analysis`,
      showWhen: (data) => !!(data.resumeText || data.resumeId),
    },
    {
      id: "tailored-resume",
      label: "Tailored Resume",
      icon: FileEdit,
      path: `/ai/job-prep/${sessionId}/tailored-resume`,
      isOptional: true,
      showWhen: (data) => !!(data.resumeText || data.resumeId),
    },
    {
      id: "questions",
      label: "Interview Questions",
      icon: MessageSquare,
      path: `/ai/job-prep/${sessionId}/questions`,
    },
    {
      id: "challenges",
      label: "Coding Challenges",
      icon: Code,
      path: `/ai/job-prep/${sessionId}/challenges`,
      showWhen: (data) => data.codingChallenges?.length > 0,
    },
    {
      id: "study-plan",
      label: "Study Plan",
      icon: Calendar,
      path: `/ai/job-prep/${sessionId}/study-plan`,
    },
  ];

  // Filter steps based on session data
  const visibleSteps = allSteps.filter((step) => {
    if (step.showWhen) {
      return step.showWhen(sessionData);
    }
    return true;
  });

  // Determine if a step is completed based on pathname or currentStep
  const isStepCompleted = (stepIndex: number) => {
    return currentStep > stepIndex + 1;
  };

  const isStepCurrent = (stepPath: string) => {
    return pathname.includes(stepPath);
  };

  const handleStepClick = (path: string) => {
    router.push(path);
  };

  const handleViewModeToggle = () => {
    router.push(`/ai/job-prep/${sessionId}/classic`);
  };

  return (
    <div className="w-full mb-8">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Your Progress
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleViewModeToggle}
          className="gap-2"
        >
          <List className="w-4 h-4" />
          {viewMode === "step-by-step" ? "Switch to Classic View" : "Step-by-Step View"}
        </Button>
      </div>

      {/* Step Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {visibleSteps.map((step, index) => {
          const Icon = step.icon;
          const completed = isStepCompleted(index);
          const current = isStepCurrent(step.path);
          const upcoming = !completed && !current;

          return (
            <button
              key={step.id}
              onClick={() => handleStepClick(step.path)}
              className={cn(
                "relative flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300",
                "hover:shadow-md hover:scale-105",
                current &&
                  "border-primary bg-primary/5 shadow-lg scale-105",
                completed &&
                  "border-green-500/30 bg-green-50 dark:bg-green-950/20",
                upcoming && "border-border/50 opacity-70 hover:opacity-100"
              )}
            >
              {/* Step Number or Status Icon */}
              <div
                className={cn(
                  "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                  current && "bg-primary text-white",
                  completed && "bg-green-500 text-white",
                  upcoming && "bg-muted text-muted-foreground"
                )}
              >
                {completed ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>

              {/* Icon */}
              <div
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                  current && "bg-primary text-white",
                  completed && "bg-green-500 text-white",
                  upcoming && "bg-muted text-muted-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
              </div>

              {/* Label */}
              <div className="text-center">
                <p
                  className={cn(
                    "text-xs font-medium",
                    current && "text-primary",
                    completed && "text-green-600 dark:text-green-400",
                    upcoming && "text-muted-foreground"
                  )}
                >
                  {step.label}
                </p>
                {step.isOptional && (
                  <span className="text-[10px] text-muted-foreground italic">
                    Optional
                  </span>
                )}
              </div>

              {/* Arrow for non-last items */}
              {index < visibleSteps.length - 1 && (
                <ChevronRight className="absolute -right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground hidden xl:block" />
              )}
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">
            Overall Progress
          </span>
          <span className="text-sm font-medium text-foreground">
            {Math.round((currentStep / visibleSteps.length) * 100)}%
          </span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all duration-500"
            style={{
              width: `${(currentStep / visibleSteps.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
