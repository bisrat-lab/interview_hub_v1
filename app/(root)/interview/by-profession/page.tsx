import ProfessionsCard from "@/components/ProfessionsCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const ByProfessionPage = () => {
  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
      <div className=" md:flex justify-between mb-4">
        <h1 className="text-base md:text-2xl font-bold mb-3 md:mb-6">
          Role-Based Interview Questions
        </h1>
        <Button asChild>
          <Link href="/interview/by-profession/new">+ Post Question</Link>
        </Button>
      </div>
      <ProfessionsCard />
    </div>
  );
};

export default ByProfessionPage;
