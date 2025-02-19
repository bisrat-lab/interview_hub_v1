import InterviewList from '@/components/InterviewList';
import { interviewQuestions } from '@/constants'
import React from 'react'

const InterviewPage = async() => {
  //Get all Interview question sample from constant for now 
  
  const InterviewData = interviewQuestions;
  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-6">Interview Questions</h1>
      <InterviewList InterviewData={InterviewData} />
    </div>
  )
}

export default InterviewPage


