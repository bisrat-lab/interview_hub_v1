"use client";
import React from "react";
import { InterviewQuestion } from "@/types";
import { updateLike } from "@/lib/action/updateLike";
import BaseInterviewList from "./BaseInterviewList";

interface InterviewListProps {
  InterviewData: InterviewQuestion[];
  category: string;
  userFavorites: string[];
  /** Guest first-load window (see BaseInterviewList). */
  guestInitialVisibleCount?: number;
}

const InterviewList: React.FC<InterviewListProps> = ({
  InterviewData,
  category,
  userFavorites,
  guestInitialVisibleCount,
}) => {
  return (
    <BaseInterviewList
      InterviewData={InterviewData}
      category={category}
      userFavorites={userFavorites}
      onLike={updateLike}
      guestInitialVisibleCount={guestInitialVisibleCount}
      levelOptions={[
        { value: "easy", label: "Easy" },
        { value: "medium", label: "Medium" },
        { value: "hard", label: "Hard" },
      ]}
    />
  );
};

export default InterviewList;

