import { SignUp } from '@clerk/nextjs'
import { Metadata } from 'next';
import React from 'react'

export const signUpMetadata: Metadata = {
  title: "Sign Up for DevVlt - Free Interview Prep",
  description: "Join DevVlt for free and ace your tech interviews with our tools!",
  keywords: "DevVlt sign up, free interview prep, developer registration",
  openGraph: {
    title: "Sign Up for DevVlt",
    description: "Start your interview prep journey with a free DevVlt account.",
    url: "https://devvlt.com/sign-up",
    type: "website",
  },
  robots: "noindex, follow",
};

const SignUpPage = () => {
  return <SignUp />
}

export default SignUpPage