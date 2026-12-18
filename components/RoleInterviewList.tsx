"use client";
import React from "react";
import { InterviewQuestion } from "@/types";
import { updateRoleLike } from "@/lib/action/updateLike";
import BaseInterviewList from "./BaseInterviewList";

interface InterviewListProps {
  InterviewData: InterviewQuestion[];
  category: string;
  userFavorites: string[];
  /** Guest grouped layout (see BaseInterviewList). */
  guestLayout?: "default" | "grouped";
  guestTopicLabel?: string;
}

/**
 * Role-based pages navigate seniority and question type through the
 * RolePageHeader pills, so the list toolbar is keyword search only.
 */
const RoleInterviewList: React.FC<InterviewListProps> = ({
  InterviewData,
  category,
  userFavorites,
  guestLayout,
  guestTopicLabel,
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
      guestLayout={guestLayout}
      guestTopicLabel={guestTopicLabel}
    />
  );
};

export default RoleInterviewList;
