"use client";
import React from "react";
import { InterviewQuestion } from "@/types";
import { updateLike } from "@/lib/action/updateLike";
import BaseInterviewList from "./BaseInterviewList";

interface InterviewListProps {
  InterviewData: InterviewQuestion[];
  category: string;
  userFavorites: string[];
}

const InterviewList: React.FC<InterviewListProps> = ({
  InterviewData,
  category,
  userFavorites,
}) => {
  return (
    <BaseInterviewList
      InterviewData={InterviewData}
      category={category}
      userFavorites={userFavorites}
      onLike={updateLike}
      levelOptions={[
        { value: "easy", label: "Easy" },
        { value: "medium", label: "Medium" },
        { value: "hard", label: "Hard" },
      ]}
    />
  );
};

export default InterviewList;

