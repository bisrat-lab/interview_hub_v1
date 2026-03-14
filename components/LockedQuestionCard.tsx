"use client";
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Lock } from "lucide-react";
import { InterviewQuestion } from "@/types";

interface LockedQuestionCardProps {
  question: InterviewQuestion;
}

const LockedQuestionCard: React.FC<LockedQuestionCardProps> = ({ question }) => {
  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden relative">
      {/* Blur overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-gray-100/50 dark:bg-gray-900/50 z-10 flex items-center justify-center">
        <div className="text-center">
          <Lock className="w-12 h-12 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Question Locked
          </p>
        </div>
      </div>

      {/* Blurred content */}
      <div className="filter blur-sm pointer-events-none">
        <CardHeader className="-m-3 md:px-8 md:pt-9">
          <CardTitle className="text-base md:text-xl font-semibold text-gray-800 dark:text-white line-clamp-2">
            {question.question}
          </CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-2 mt-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
              {question.category}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 capitalize">
              {question.level}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
              {question.type}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="-m-3 md:px-8">
          <div className="h-16 bg-gray-50 dark:bg-gray-900 rounded"></div>
        </CardContent>
      </div>
    </Card>
  );
};

export default LockedQuestionCard;
