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

/**
 * Role-based pages navigate seniority and question type through the
 * RolePageHeader pills, so the list toolbar is keyword search only.
 */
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
      cardContext="role"
      accent="secondary"
      searchOnly
    />
  );
};

export default RoleInterviewList;
