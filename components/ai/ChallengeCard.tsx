"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  CheckCircle2,
  Circle,
  Loader2,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { toggleChallengeCompleted } from "@/lib/ai/progress";
import { useRouter } from "next/navigation";

interface ChallengeCardProps {
  index: number;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  technologies: string[];
  testCases?: string[];
  isCompleted: boolean;
  sessionId: string;
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy":
      return "text-green-600 bg-green-100 dark:bg-green-950 dark:text-green-400";
    case "Medium":
      return "text-yellow-600 bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-400";
    case "Hard":
      return "text-red-600 bg-red-100 dark:bg-red-950 dark:text-red-400";
    default:
      return "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400";
  }
};

export default function ChallengeCard({
  index,
  title,
  description,
  difficulty,
  technologies,
  testCases,
  isCompleted: initialIsCompleted,
  sessionId,
}: ChallengeCardProps) {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCompleted, setIsCompleted] = useState(initialIsCompleted);
  const [copied, setCopied] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleCopy = async () => {
    const textToCopy = `${title}\n\n${description}\n\nTechnologies: ${technologies.join(
      ", "
    )}${testCases ? `\n\nTest Cases:\n${testCases.join("\n")}` : ""}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Challenge copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const toggleCompleted = async () => {
    setIsUpdating(true);
    try {
      const result = await toggleChallengeCompleted(sessionId, index);

      if (result.success) {
        setIsCompleted(result.isCompleted || false);
        toast({
          title: result.message,
          description: result.isCompleted
            ? "Congratulations! Keep up the great work"
            : "Challenge removed from completed list",
        });
        router.refresh();
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update progress",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div
      className={`glass rounded-xl border-2 transition-all duration-300 ${
        isCompleted
          ? "border-green-500/30 bg-green-50/50 dark:bg-green-950/10"
          : "border-border/50 hover:border-primary/50"
      }`}
    >
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(
                  difficulty
                )}`}
              >
                {difficulty}
              </span>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={toggleCompleted}
              disabled={isUpdating}
              className={`${
                isCompleted
                  ? "text-green-600 hover:text-green-700"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {isUpdating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isCompleted ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <Circle className="w-5 h-5" />
              )}
            </Button>
            <Button size="sm" variant="ghost" onClick={handleCopy}>
              {copied ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-3">
          {technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Toggle Test Cases */}
        {testCases && testCases.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full justify-between mt-2"
          >
            <span className="text-sm text-muted-foreground">
              {isExpanded ? "Hide" : "Show"} Test Cases
            </span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        )}
      </div>

      {/* Test Cases (Expandable) */}
      {isExpanded && testCases && testCases.length > 0 && (
        <div className="px-5 pb-5">
          <div className="pt-3 border-t border-border/30">
            <p className="text-xs font-semibold text-muted-foreground mb-2">
              Test Cases:
            </p>
            <ul className="list-disc list-inside space-y-1">
              {testCases.map((testCase, tcIndex) => (
                <li key={tcIndex} className="text-xs text-muted-foreground">
                  {testCase}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
