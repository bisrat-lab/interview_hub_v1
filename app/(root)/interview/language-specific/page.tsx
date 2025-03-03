import InterviewCard from '@/components/InterviewCard';
import React from 'react';

const LangBaseInterviewPage = async () => {
  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-6">Language-Specific Interview Questions</h1>
      <InterviewCard/>
    </div>
  );
};

export default LangBaseInterviewPage;