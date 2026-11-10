"use client";
import React, { useEffect, useState } from "react";
import { InterviewQuestion } from "@/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "./ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import {
  ChevronDown,
  ChevronUp,
  ThumbsUpIcon,
} from "lucide-react";
import CodeHighlighter from "./CodeHighlighter";
import { useUser } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import LockedQuestionCard from "./LockedQuestionCard";
import UnlockQuestionsCTA from "./UnlockQuestionsCTA";
import QuestionBadges from "./QuestionBadges";
import { GUEST_FREE_QUESTION_COUNT } from "@/lib/access/freeTier";

interface BaseInterviewListProps {
  InterviewData: InterviewQuestion[];
  category: string;
  userFavorites: string[];
  onLike: (questionId: string) => Promise<{
    success: boolean;
    likes: number;
    hasLiked: boolean;
  }>;
  levelOptions?: Array<{ value: string; label: string }>;
}

const BaseInterviewList: React.FC<BaseInterviewListProps> = ({
  InterviewData,
  category,
  userFavorites,
  onLike,
  levelOptions = [
    { value: "easy", label: "Easy" },
    { value: "medium", label: "Medium" },
    { value: "hard", label: "Hard" },
  ],
}) => {
  const { user } = useUser();
  const [showAnswers, setShowAnswers] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [likes, setLikes] = useState<{ [key: string]: number | undefined }>({});
  const [userLikes, setUserLikes] = useState<{ [key: string]: boolean }>({});
  const [filters, setFilters] = useState({
    level: "",
    type: "",
    search: "",
  });
  const [visibleItems, setVisibleItems] = useState(5);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setVisibleItems(5);
  };

  const handleResetFilters = () => {
    setFilters({ level: "", type: "", search: "" });
    setVisibleItems(5);
  };

  const handleToggleAnswer = (id: string) => {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const initialLikes: { [key: string]: number | undefined } = {};
    const initialUserLikes: { [key: string]: boolean } = {};
    InterviewData.forEach((question) => {
      initialLikes[question._id] = question.likes;
      initialUserLikes[question._id] = userFavorites.includes(question._id);
    });
    setLikes(initialLikes);
    setUserLikes(initialUserLikes);
  }, [InterviewData, userFavorites]);

  const handleLike = async (questionId: string) => {
    if (!user) {
      alert("Please sign in to like questions.");
      return;
    }
    try {
      const result = await onLike(questionId);
      if (result.success) {
        setLikes((prev) => ({ ...prev, [questionId]: result.likes }));
        setUserLikes((prev) => ({ ...prev, [questionId]: result.hasLiked }));
      }
    } catch (error) {
      console.error("Error handling like:", error);
    }
  };

  const filteredData = InterviewData.filter((question) => {
    return (
      (filters.level ? question.level === filters.level : true) &&
      (filters.type ? question.type === filters.type : true) &&
      (filters.search
        ? question.question.toLowerCase().includes(filters.search.toLowerCase())
        : true)
    );
  });

  // Guests can read the first GUEST_FREE_QUESTION_COUNT answers (enforced server-side)
  const MAX_FREE_QUESTIONS = GUEST_FREE_QUESTION_COUNT;
  const PREVIEW_LOCKED_COUNT = 3;
  const isAuthenticated = !!user;

  const minVisibleForGuests = MAX_FREE_QUESTIONS + PREVIEW_LOCKED_COUNT;
  const actualVisibleItems = !isAuthenticated && visibleItems < minVisibleForGuests
    ? minVisibleForGuests
    : visibleItems;

  const visibleData = filteredData.slice(0, actualVisibleItems);
  const hasMoreItems = visibleData.length < filteredData.length;

  const renderAnswer = (answer: any) => {
    return answer.split("\n").map((line: any, index: any) => (
      <p key={index} className="text-gray-700 dark:text-gray-200 mb-2 text-sm leading-6">
        {line}
      </p>
    ));
  };

  return (
    <div className="">
      <div className="container max-w-7xl mx-auto  md:px-6 lg:px-8">
        {/* Filter Menu */}
        <div className="mb-10 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Select
              value={filters.level}
              onValueChange={(value) => handleFilterChange("level", value)}
            >
              <SelectTrigger className="rounded-full bg-gray-100 dark:bg-gray-700 border-0 shadow-sm">
                <SelectValue placeholder="Filter by Level" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {levelOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Input
              placeholder="Search questions..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="rounded-full bg-gray-100 dark:bg-gray-700 border-0 shadow-sm focus:ring-indigo-500"
            />

            <Button
              variant="outline"
              className="rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
              onClick={handleResetFilters}
            >
              Reset Filters
            </Button>
          </div>
        </div>

        {/* Interview Questions List */}
        <div className="space-y-6">
          {visibleData.length > 0 ? (
            visibleData.map((question) => {
              // The server decides what is locked (lib/interview/redaction.ts) and
              // strips locked answers before they reach the client. This flag
              // only controls presentation.
              const isLocked = question.isLocked === true;

              if (isLocked) {
                return <LockedQuestionCard key={question._id} question={question} />;
              }

              return (
                <Card
                  key={question._id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  <CardHeader className="-m-3 md:px-8 md:pt-9">
                    <CardTitle className="text-base md:text-xl font-semibold text-gray-800 dark:text-white line-clamp-2">
                      {question.question}
                    </CardTitle>
                    <CardDescription className="flex flex-wrap items-center gap-2 mt-2">
                      <QuestionBadges
                        category={question.category}
                        level={question.level}
                        type={question.type}
                      />
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="-m-3 md:px-8">
                    <div className="flex items-center justify-between my-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2"
                        onClick={() => handleToggleAnswer(question._id)}
                      >
                        {showAnswers[question._id]
                          ? "Hide Answer"
                          : "Show Answer"}
                        {showAnswers[question._id] ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </Button>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 shadow-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300">
                          <ThumbsUpIcon
                            size={15}
                            className={cn(
                              userLikes[question._id]
                                ? "text-white bg-red-500 rounded-full flex items-center p-1 animate-pulse"
                                : " bg-whit rounded-ful p-1 text-gray-600 dark:text-gray-300",
                              "w-6 h-6 cursor-pointer"
                            )}
                            onClick={() => handleLike(question._id)}
                          />
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            {likes[question._id] || question.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                    {showAnswers[question._id] && (
                      <div className="mt-4 bg-gray-50 dark:bg-gray-900 p-2 md:p-4 rounded-lg shadow-inner">
                        <div className="text-gray-700 dark:text-gray-200 mb-4 leading-relaxed text-sm">
                          {renderAnswer(question.answer)}
                        </div>
                        {question.codeExample && (
                          <CodeHighlighter
                            code={question.codeExample}
                            language="javascript"
                          />
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Oops, no questions here... yet! 🕵️‍♂️ We're busy cooking up some fresh, brain-tickling questions for you! 🧠🍳 Stay tuned! 🎉
              </p>
            </div>
          )}
        </div>

        {/* CTA for unauthenticated users */}
        {!isAuthenticated && filteredData.length > MAX_FREE_QUESTIONS && (
          <UnlockQuestionsCTA />
        )}

        {/* Load More Button */}
        {hasMoreItems && (
          <div className="flex justify-center mt-10">
            <Button
              variant="outline"
              className="rounded-full border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/20 px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => setVisibleItems((prev) => prev + 5)}
            >
              Load More
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BaseInterviewList;
