import { SignIn } from "@clerk/nextjs";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";

export const signInMetadata: Metadata = {
  title: "Sign In to DevVlt - Access Interview Prep",
  description: "Log in to DevVlt to start mastering coding & interview skills now!",
  keywords: "DevVlt login, interview prep sign in, developer account",
  openGraph: {
    title: "Sign In to DevVlt",
    description: "Access your interview prep hub by signing in to DevVlt.",
    url: "https://devvlt.com/sign-in",
    type: "website",
  },
  robots: "noindex, follow", // Auth pages shouldn’t be indexed
};


const SignInPage = () => {
  return (
    <section className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center  sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl shadow-2xl overflow-hidden w-full max-w-5xl">
        {/* Left Section - Branding */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-10 md:p-12 flex flex-col justify-center items-center text-white relative">
          {/* Animated Background Element */}
          <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10 animate-pulse" />
          
          {/* Logo and Text */}
          <div className="relative z-10 text-center">
            <a href="/" className="mb-8 inline-block">
              <span className="sr-only">Home</span>
              {/* Replace with your logo */}
              {/* <Image src="/path/to/logo.svg" alt="Logo" width={80} height={80} /> */}
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-purple-600 text-2xl font-bold shadow-lg">
                IH
              </div>
            </a>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-4 tracking-tight">
              Interview Hub
            </h2>
            <p className="text-base md:text-xl text-gray-100 leading-relaxed max-w-md">
              Elevate your interview skills with curated questions, expert answers, and hands-on coding practice.
            </p>
          </div>
        </div>

        {/* Right Section - Sign In/Sign Up */}
        <div className="bg-white dark:bg-gray-800 py-4 md:p-12 flex items-center justify-center">
          <div className="w-full max-w-md flex flex-col items-center justify-center">
            {/* Header */}
            <div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
              Sign In or Sign Up
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-center">
              Access your account or join our community to start preparing today.
            </p>
            </div>

            {/* SignIn Component */}
            <SignIn
             
              routing="path"
              path="/sign-in"
              signUpUrl="/sign-up"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignInPage;