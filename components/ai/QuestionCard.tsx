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
import { toggleQuestionPracticed } from "@/lib/ai/progress";
import { useRouter } from "next/navigation";

interface QuestionCardProps {
  index: number;
  question: string;
  expectedAnswer?: string;
  category: string;
  difficulty?: "Easy" | "Medium" | "Hard";
  relatedProject?: string;
  isPracticed: boolean;
  sessionId: string;
  questionType: "interview" | "resume";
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

export default function QuestionCard({
  index,
  question,
  expectedAnswer,
  category,
  difficulty,
  relatedProject,
  isPracticed: initialIsPracticed,
  sessionId,
  questionType,
}: QuestionCardProps) {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPracticed, setIsPracticed] = useState(initialIsPracticed);
  const [copied, setCopied] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleCopy = async () => {
    const textToCopy = expectedAnswer
      ? `Q: ${question}\n\nA: ${expectedAnswer}`
      : question;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Question copied to clipboard",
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

  const togglePracticed = async () => {
    setIsUpdating(true);
    try {
      const result = await toggleQuestionPracticed(sessionId, index);

      if (result.success) {
        setIsPracticed(result.isPracticed || false);
        toast({
          title: result.message,
          description: result.isPracticed
            ? "Great job! Keep practicing"
            : "Question removed from practiced list",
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
        isPracticed
          ? "border-green-500/30 bg-green-50/50 dark:bg-green-950/10"
          : "border-border/50 hover:border-primary/50"
      }`}
    >
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {category}
              </span>
              {difficulty && (
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(
                    difficulty
                  )}`}
                >
                  {difficulty}
                </span>
              )}
              {relatedProject && (
                <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-medium">
                  {relatedProject}
                </span>
              )}
            </div>
            <h3 className="text-base font-semibold text-foreground leading-relaxed">
              {question}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={togglePracticed}
              disabled={isUpdating}
              className={`${
                isPracticed
                  ? "text-green-600 hover:text-green-700"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {isUpdating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isPracticed ? (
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

        {/* Toggle Button */}
        {expectedAnswer && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full justify-between mt-2"
          >
            <span className="text-sm text-muted-foreground">
              {isExpanded ? "Hide" : "Show"} Answer
            </span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        )}
      </div>

      {/* Answer (Expandable) */}
      {isExpanded && expectedAnswer && (
        <div className="px-5 pb-5">
          <div className="pl-4 border-l-2 border-primary/30 pt-2">
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {expectedAnswer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
