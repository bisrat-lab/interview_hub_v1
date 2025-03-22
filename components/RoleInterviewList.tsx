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
  Eye,
  MessageSquare,
} from "lucide-react";
import CodeHighlighter from "./CodeHighlighter";
import { useUser } from "@clerk/nextjs";
import { updateRoleLike } from "@/lib/action/updateLike";
import { cn } from "@/lib/utils";

interface InterviewListProps {
  InterviewData: InterviewQuestion[];
  category: string;
  userFavorites: string[];
}

const RoleInterviewList: React.FC<InterviewListProps> = ({
  InterviewData,
  category,
  userFavorites,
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

  const renderAnswer = (answer: any) => {
    return answer.split("\n").map((line: any, index: any) => (
      <p key={index} className="text-gray-700 dark:text-gray-200 mb-2">
        {line}
      </p>
    ));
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
      const result = await updateRoleLike(questionId);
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

  const visibleData = filteredData.slice(0, visibleItems);
  const hasMoreItems = visibleData.length < filteredData.length;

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
                <SelectItem value="junior">Junior</SelectItem>
                <SelectItem value="mid">Mid</SelectItem>
                <SelectItem value="senior">Senior</SelectItem>
              </SelectContent>
            </Select>
{/* 
            <Select
              value={filters.type}
              onValueChange={(value) => handleFilterChange("type", value)}
            >
              <SelectTrigger className="rounded-full bg-gray-100 dark:bg-gray-700 border-0 shadow-sm">
                <SelectValue placeholder="Filter by Type" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="Technical">Technical</SelectItem>
                <SelectItem value="conceptual">Conceptual</SelectItem>
                <SelectItem value="system-design">System-Design</SelectItem>
                <SelectItem value="Cross-Browser Compatibility">
                  Cross-Browser Compatibility
                </SelectItem>
                <SelectItem value="debugging">debugging</SelectItem>
                <SelectItem value="Responsive Design">
                  Responsive Design
                </SelectItem>
                <SelectItem value="coding">Coding</SelectItem>
                <SelectItem value="behavioral">Behavioral</SelectItem>
              </SelectContent>
            </Select> */}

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
            visibleData.map((question) => (
              <Card
                key={question._id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <CardHeader className="-m-3 md:px-8 md:pt-9">
                  <CardTitle className="text-base md:text-xl font-semibold text-gray-800 dark:text-white line-clamp-2">
                    {question.question}
                  </CardTitle>
                  <CardDescription className="flex flex-wrap items-center gap-2 mt-2">
                    {/* Category Badge */}
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        question.category === "frontend"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200"
                          : question.category === "React"
                          ? "bg-blue-100 text-blue-800"
                          : question.category === "HTML"
                          ? "bg-orange-100 text-orange-800"
                          : question.category === "CSS"
                          ? "bg-purple-100 text-purple-800"
                          : question.category === "Node.js"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      } dark:bg-opacity-20`}
                    >
                      {question.category}
                    </span>
                    {/* Level Badge */}
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        question.level === "junior"
                          ? "bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-50"
                          : question.level === "mid"
                          ? "bg-purple-100 text-purple-800 dark:bg-purple-600 dark:text-purple-50"
                          : "bg-blue-100 text-blue-800 dark:bg-blue-600 dark:text-blue-50"
                      } dark:bg-opacity-30`}
                    >
                      {question.level}
                    </span>
                    {/* Type Badge */}
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-600 dark:text-red-50 dark:bg-opacity-30 capitalize`}
                    >
                      {question.type}
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="-m-3 md:px-8">
                  <div className="flex items-center justify-between my-4">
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
                      {/* Likes */}
                      <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 shadow-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300">
                        <ThumbsUpIcon
                          size={15}
                          className={cn(
                            userLikes[question._id]
                              ? "text-white bg-red-500 rounded-full flex items-center p-1 animate-pulse"
                              : "  p-1 text-gray-600 dark:text-gray-300",
                            "w-6 h-6 cursor-pointer"
                          )}
                          onClick={() => handleLike(question._id)}
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                          {likes[question._id] || question.likes}
                        </span>
                      </div>
                      {/* Views (Mock Data) */}
                    </div>
                  </div>
                  {showAnswers[question._id] && (
                    <div className="mt-4 bg-gray-50 dark:bg-gray-900 p-2 md:p-4 rounded-lg shadow-inner">
                      <div className="text-gray-700 dark:text-gray-200 mb-4 leading-relaxed text-sm ">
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
            ))
          ) : (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <p className="text-lg text-gray-600 dark:text-gray-300">
                🚧 Oops! It looks like we're still polishing this section.{" "}
                <br />
                Our team is working hard to bring you the best questions. <br />
                Stay tuned—something awesome is coming soon! 🚀
              </p>
            </div>
          )}
        </div>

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

export default RoleInterviewList;
