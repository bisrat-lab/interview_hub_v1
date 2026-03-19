"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  CheckCircle2,
  Circle,
  Calendar,
  Target,
  ListChecks,
  Loader2,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { toggleStudyDayCompleted } from "@/lib/ai/progress";
import { useRouter } from "next/navigation";

interface StudyPlanDayProps {
  day: number;
  title: string;
  topics: string[];
  tasks: string[];
  isCompleted: boolean;
  sessionId: string;
}

export default function StudyPlanDay({
  day,
  title,
  topics,
  tasks,
  isCompleted: initialIsCompleted,
  sessionId,
}: StudyPlanDayProps) {
  const router = useRouter();
  const [isCompleted, setIsCompleted] = useState(initialIsCompleted);
  const [checkedTasks, setCheckedTasks] = useState<Set<number>>(new Set());
  const [isUpdating, setIsUpdating] = useState(false);

  const toggleCompleted = async () => {
    setIsUpdating(true);
    try {
      const result = await toggleStudyDayCompleted(sessionId, day);

      if (result.success) {
        setIsCompleted(result.isCompleted || false);
        toast({
          title: result.message,
          description: result.isCompleted
            ? `Great job completing Day ${day}!`
            : "Day removed from completed list",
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

  const toggleTask = async (taskIndex: number) => {
    const newChecked = new Set(checkedTasks);
    if (newChecked.has(taskIndex)) {
      newChecked.delete(taskIndex);
    } else {
      newChecked.add(taskIndex);
    }
    setCheckedTasks(newChecked);

    // Auto-complete day if all tasks are checked
    if (newChecked.size === tasks.length && !isCompleted) {
      await toggleCompleted();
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
      <div className="p-5 border-b border-border/30">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1">
            {/* Day Number */}
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg ${
                isCompleted
                  ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {day}
            </div>

            {/* Title & Info */}
            <div className="flex-1">
              <h3 className="text-lg font-bold text-foreground mb-2">
                {title}
              </h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Target className="w-3.5 h-3.5" />
                  <span>{topics.length} topics</span>
                </div>
                <div className="flex items-center gap-1">
                  <ListChecks className="w-3.5 h-3.5" />
                  <span>{tasks.length} tasks</span>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Button */}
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
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isCompleted ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Topics */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" />
            Topics to Cover
          </h4>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Tasks Checklist */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-primary" />
            Tasks
          </h4>
          <div className="space-y-2">
            {tasks.map((task, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <Checkbox
                  checked={checkedTasks.has(index) || isCompleted}
                  onCheckedChange={() => toggleTask(index)}
                  disabled={isCompleted}
                  className="mt-0.5"
                />
                <label
                  className={`text-sm flex-1 cursor-pointer ${
                    checkedTasks.has(index) || isCompleted
                      ? "line-through text-muted-foreground"
                      : "text-foreground"
                  }`}
                  onClick={() => !isCompleted && toggleTask(index)}
                >
                  {task}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4 pt-4 border-t border-border/30">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>Task Progress</span>
            <span>
              {checkedTasks.size}/{tasks.length}
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all duration-300"
              style={{
                width: `${
                  isCompleted ? 100 : (checkedTasks.size / tasks.length) * 100
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
