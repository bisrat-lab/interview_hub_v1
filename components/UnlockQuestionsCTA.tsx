"use client";
import React from "react";
import { Button } from "./ui/button";
import { Lock, Sparkles } from "lucide-react";
import Link from "next/link";

const UnlockQuestionsCTA: React.FC = () => {
  return (
    <div className="my-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl shadow-2xl p-8 text-center text-white">
      <div className="flex justify-center mb-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
          <Lock className="w-12 h-12" />
        </div>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold mb-3 flex items-center justify-center gap-2">
        <Sparkles className="w-6 h-6" />
        Unlock All Interview Questions
        <Sparkles className="w-6 h-6" />
      </h2>
      <p className="text-lg mb-6 opacity-90">
        Create a free account to access hundreds of interview questions with detailed answers and code examples.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          asChild
          size="lg"
          className="bg-white text-indigo-600 hover:bg-gray-100 font-semibold shadow-lg"
        >
          <Link href="/sign-up">Create Free Account</Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="border-2 border-white text-white hover:bg-white/10 font-semibold"
        >
          <Link href="/sign-in">Sign In</Link>
        </Button>
      </div>
      <p className="mt-4 text-sm opacity-75">
        No credit card required • Access in seconds • 100% free
      </p>
    </div>
  );
};

export default UnlockQuestionsCTA;
