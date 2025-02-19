"use client";

import React, { useState } from "react";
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
import { ChevronDown, ChevronUp, Heart, ThumbsUpIcon } from "lucide-react";
import CodeHighlighter from "./CodeHighlighter";

interface InterviewListProps {
  InterviewData: InterviewQuestion[];
}

const InterviewList: React.FC<InterviewListProps> = ({ InterviewData }) => {
  const [showAnswers, setShowAnswers] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [likes, setLikes] = useState<{ [key: string]: number }>({});
  const [filters, setFilters] = useState({
    category: "",
    level: "",
    type: "",
    search: "",
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      category: "",
      level: "",
      type: "",
      search: "",
    });
  };

  const handleToggleAnswer = (id: string) => {
    setShowAnswers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleLike = (id: string) => {
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const filteredData = InterviewData.filter((question) => {
    return (
      (filters.category ? question.category === filters.category : true) &&
      (filters.level ? question.level === filters.level : true) &&
      (filters.type ? question.type === filters.type : true) &&
      (filters.search
        ? question.question.toLowerCase().includes(filters.search.toLowerCase())
        : true)
    );
  });
  return (
    <div>
      {/* Filter Menu */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            onValueChange={(value) => handleFilterChange("category", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="JavaScript">JavaScript</SelectItem>
              <SelectItem value="React">React</SelectItem>
              <SelectItem value="HTML">HTML</SelectItem>
              <SelectItem value="CSS">CSS</SelectItem>
              <SelectItem value="Node.js">Node.js</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("level", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Hard">Hard</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("type", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Technical">Technical</SelectItem>
              <SelectItem value="Behavioral">Behavioral</SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="Search questions..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
        </div>
        <Button
          variant="outline"
          className="mt-4 w-full md:w-auto"
          onClick={handleResetFilters}
        >
          Reset Filters
        </Button>
      </div>

      {/* Interview Questions List */}
      <div className="space-y-6">
        {filteredData.map((question) => (
          <Card
            key={question._id}
            className="w-full hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <CardTitle className="text-xl">{question.question}</CardTitle>
              <CardDescription className="text-sm text-gray-600">
                {question.category} • {question.level} • {question.type}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  className="flex items-center gap-2"
                  onClick={() => handleToggleAnswer(question._id)}
                >
                  {showAnswers[question._id] ? "Hide Answer" : "Show Answer"}
                  {showAnswers[question._id] ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </Button>
                <div className="flex items-center gap-2">
                  
                  <div className=" flex items-center justify-center gap-2 bg-slate-100  rounded-full px-3 py-1">
                      <ThumbsUpIcon
                        size={15}
                        className={`${
                          likes[question._id]
                            ? "text-red-500"
                            : "text-gray-500"
                        } cursor-pointer transition-colors hover:text-red-500`}
                        onClick={() => handleLike(question._id)}
                      />
                   
                    <span className="text-sm text-gray-500">
                      {likes[question._id] || question.likes}
                    </span>
                  </div>
                </div>
              </div>
              {showAnswers[question._id] && (
                <div className="mt-4">
                  <p className="text-gray-700 mb-4">{question.answer}</p>
                  {question.codeExample && (
                    <CodeHighlighter code={question.codeExample} language='javaScript'/>
                    // <pre className="bg-gray-100 p-4 rounded-md text-sm overflow-x-auto">
                    //   <code>{question.codeExample}</code>
                    // </pre>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default InterviewList;
