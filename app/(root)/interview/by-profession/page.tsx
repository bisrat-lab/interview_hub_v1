import ProfessionsCard from "@/components/ProfessionsCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { Briefcase, Plus } from "lucide-react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Role-Specific Interview Questions - DevVlt",
  description: "Explore Role-specific interview questions to ace your tech interviews with DevVlt.",
  keywords: "by-profession interview, coding prep, tech interview questions, developer skills",
  openGraph: {
    title: "Role-Specific Interview Prep - DevVlt",
    description: "Master coding interviews with DevVlt's Role-specific question vault.",
    url: "https://devvlt.com/interview/by-profession",
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-by-profession.jpg",
        width: 1200,
        height: 630,
        alt: "Role-Specific Interview Prep",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Role-Specific Interview Questions - DevVlt",
    description: "Prep for coding interviews with DevVlt's Role-specific resources.",
    images: "https://devvlt.com/images/og-by-profession.jpg",
  },
  alternates: {
    canonical: "https://devvlt.com/interview/by-profession",
  },
  robots: "index, follow",
};

const ByProfessionPage = () => {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Background Elements */}
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-secondary rounded-full blur-3xl opacity-20 animate-float" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-3xl space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border animate-scale-in">
                <Briefcase className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium text-muted-foreground">
                  13 Developer Roles
                </span>
              </div>

              {/* Title */}
              <h1 className="text-display text-foreground">
                Role-Based <span className="gradient-text">Interview Questions</span>
              </h1>

              {/* Description */}
              <p className="text-xl text-muted-foreground leading-relaxed">
                Prepare for your dream role with targeted interview questions. Whether you're aiming
                for Frontend, Backend, DevOps, or any other role, we have the right questions to help you succeed.
              </p>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 pt-4">
                {[
                  { value: "500+", label: "Questions" },
                  { value: "13", label: "Roles" },
                  { value: "30K+", label: "Learners" },
                ].map((stat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full gradient-secondary" />
                    <div>
                      <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="shrink-0">
              <Button
                asChild
                size="lg"
                className="gradient-secondary text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Link href="/interview/by-profession/new" className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Post Question
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ProfessionsCard />
        </div>
      </section>
    </div>
  );
};

export default ByProfessionPage;
