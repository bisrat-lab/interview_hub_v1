"use client";
import React from "react";
import { InterviewQuestion } from "@/types";
import { updateRoleLike } from "@/lib/action/updateLike";
import BaseInterviewList from "./BaseInterviewList";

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
  return (
    <BaseInterviewList
      InterviewData={InterviewData}
      category={category}
      userFavorites={userFavorites}
      onLike={updateRoleLike}
      levelOptions={[
        { value: "junior", label: "Junior" },
        { value: "mid", label: "Mid" },
        { value: "senior", label: "Senior" },
      ]}
    />
  );
};

export default RoleInterviewList;
