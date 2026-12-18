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
  /** Guest grouped layout (see BaseInterviewList). */
  guestLayout?: "default" | "grouped";
  guestTopicLabel?: string;
}

const InterviewList: React.FC<InterviewListProps> = ({
  InterviewData,
  category,
  userFavorites,
  guestInitialVisibleCount,
  guestLayout,
  guestTopicLabel,
}) => {
  return (
    <BaseInterviewList
      InterviewData={InterviewData}
      category={category}
      userFavorites={userFavorites}
      onLike={updateLike}
      guestInitialVisibleCount={guestInitialVisibleCount}
      guestLayout={guestLayout}
      guestTopicLabel={guestTopicLabel}
      levelOptions={[
        { value: "easy", label: "Easy" },
        { value: "medium", label: "Medium" },
        { value: "hard", label: "Hard" },
      ]}
    />
  );
};

export default InterviewList;

