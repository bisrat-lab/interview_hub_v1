import { Button } from '@/components/ui/button';
import UserQuestionForm from '@/components/user/UserQuestionForm';
import { getCurrentUserRole } from '@/lib/clerk/getCurentRole';
import { ChevronLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import type { Metadata } from "next";

export const metadata:Metadata = {
  title: "Share Interview Questions - DevVlt By Profession",
  description: "Contribute your interview experience to DevVlt. Share questions by profession and help developers ace their next coding interview!",
  keywords: "share interview questions, developer interview experience, coding interview prep, contribute interview, DevVlt",
  openGraph: {
    title: "Share Your Interview Experience - DevVlt",
    description: "Help the developer community by sharing interview questions from your profession. Join DevVlt today!",
    url: "https://devvlt.com/interview/by-profession/new", // Replace with your actual domain
    type: "website",
    images: [
      {
        url: "https://devvlt.com/og-image-share-interview.jpg", // Replace with a relevant image URL
        width: 1200,
        height: 630,
        alt: "Share Interview Questions - DevVlt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Share Interview Questions - DevVlt",
    description: "Contribute your interview experience to DevVlt and help developers prepare for success!",
    images: "https://devvlt.com/twitter-image-share-interview.jpg", // Replace with a relevant image URL
  },
  robots: "noindex, nofollow"
};

const UserQuestionPage = async() => {
  const {userMongoId}  = await getCurrentUserRole();
    return (
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 border m-6 rounded-md shadow-sm ">
          {/* Back Button */}
          <Button asChild className="mb-10" variant="outline">
            <Link href="/interview/by-profession">
              <ChevronLeft className="mr-2" /> Go Back
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Section: Description and Image */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-lg text-white flex flex-col justify-center">
          <h1 className="text-lg md:text-3xl font-bold mb-6">Share Your Interview Experience</h1>
          <p className="text-sm md:text-base mb-6">
            Help others prepare for their dream jobs by sharing the questions you were asked during your interviews.
            Your contribution will build a stronger community and make interview preparation easier for everyone.
          </p>
          <div className="flex justify-center">
            <Image
            width={600} height={600}
              src="/images/interview.svg" // Replace with your image path
              alt="Interview Illustration"
              className=" hidden object-contain md:flex"
            />
          </div>
        </div>

        {/* Right Section: Form */}
        <div className="w-full">
          <div className="border p-7 rounded-lg bg-white dark:bg-slate-900 shadow-lg">
            <UserQuestionForm userId={userMongoId} />
          </div>
        </div>
      </div>
        </div>
      );
}

export default UserQuestionPage