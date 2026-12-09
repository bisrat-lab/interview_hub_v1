import InterviewTypeCard from '@/components/InterviewTypeCard';
import { DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import { Metadata } from 'next';
import React from 'react';
import { ArrowRight, BookOpen, Code2, Lightbulb, Target, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: "Interview Prep Questions",
  description: "Explore role-specific & language-based interview questions on DevVlt.",
  keywords: "interview questions, tech interview prep, coding interview",
  openGraph: {
    title: "DevVlt Interview Prep",
    description: "Master interviews with DevVlt's tailored question vault.",
    url: "https://www.devvlt.com/interview",
    type: "website",
    siteName: "DevVlt",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://www.devvlt.com/interview",
  },
};

const InterviewPage = async () => {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section - Redesigned */}
      <section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute inset-0 gradient-subtle" />

        {/* Floating gradient orbs */}
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-10 left-10 w-80 h-80 gradient-secondary rounded-full blur-3xl opacity-20 animate-float delay-300" style={{animationDelay: '1.5s'}} />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-24 md:py-32 relative z-10">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border animate-scale-in">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                10,000+ Questions • 15+ Languages • 20+ Roles
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-display text-foreground animate-fade-in-up delay-100">
              Choose Your{" "}
              <span className="gradient-text">Interview Path</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-200">
              Access curated interview questions tailored to your target role and tech stack.
              Practice with real questions from top companies and ace your next interview.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 animate-fade-in-up delay-300">
              {[
                { icon: <BookOpen className="w-5 h-5" />, value: "10K+", label: "Questions" },
                { icon: <Code2 className="w-5 h-5" />, value: "15+", label: "Languages" },
                { icon: <Target className="w-5 h-5" />, value: "20+", label: "Roles" },
                { icon: <TrendingUp className="w-5 h-5" />, value: "90%", label: "Success Rate" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      {stat.icon}
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interview Types Section */}
      <section className="py-24 surface-1">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-heading text-foreground">
              Explore <span className="gradient-text">Question Types</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the preparation path that matches your interview goals
            </p>
          </div>

          <InterviewTypeCard />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 code-pattern opacity-20" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-heading text-foreground">
              How to <span className="gradient-text">Prepare Effectively</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Follow our proven 3-step process to interview success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: <Target className="w-8 h-8" />,
                title: "Choose Your Path",
                description: "Select questions by role, language, difficulty, or question type to match your interview needs.",
                color: "primary",
              },
              {
                step: "02",
                icon: <BookOpen className="w-8 h-8" />,
                title: "Study & Practice",
                description: "Review detailed answers, code examples, and best practices. Practice with our live code editor.",
                color: "secondary",
              },
              {
                step: "03",
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Track Progress",
                description: "Monitor your improvement, save favorites, and identify areas for focused practice.",
                color: "accent",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Connector Line (except last item) */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-border via-primary/20 to-transparent -z-10" />
                )}

                <div className="glass rounded-3xl p-8 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 h-full">
                  {/* Step Number */}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary font-bold text-2xl mb-6">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${item.color}/10 text-${item.color} mb-4`}>
                    {item.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-24 surface-1">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Tips */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                <Lightbulb className="w-4 h-4" />
                <span className="text-sm font-semibold">Pro Tips</span>
              </div>

              <h2 className="text-heading text-foreground">
                Interview Prep <span className="gradient-text">Best Practices</span>
              </h2>

              <div className="space-y-4">
                {[
                  {
                    title: "Practice consistently",
                    description: "Dedicate 30-60 minutes daily to reviewing questions in your target areas.",
                  },
                  {
                    title: "Master the fundamentals",
                    description: "Start with easy questions to build confidence before tackling harder problems.",
                  },
                  {
                    title: "Understand, don't memorize",
                    description: "Focus on understanding concepts and patterns rather than memorizing answers.",
                  },
                  {
                    title: "Simulate real interviews",
                    description: "Practice explaining your thought process out loud as you solve problems.",
                  },
                  {
                    title: "Learn from mistakes",
                    description: "Review incorrect answers thoroughly and understand why they're wrong.",
                  },
                ].map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-2xl surface-2 border border-border/50 hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-semibold flex-shrink-0 mt-1">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{tip.title}</h4>
                      <p className="text-sm text-muted-foreground">{tip.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: CTA Card */}
            <div className="glass rounded-3xl p-10 border-2 border-border/50 space-y-6">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-3xl font-bold text-foreground">
                Ready to Start Preparing?
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Choose your path above and start practicing with thousands of curated
                interview questions. Track your progress and ace your next interview.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 text-foreground">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                  <span>10,000+ questions across all difficulty levels</span>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                  <span>Detailed explanations and code examples</span>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                  <span>Live code editor for hands-on practice</span>
                </div>
              </div>

              <Button
                asChild
                size="lg"
                className="w-full gradient-primary text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Link href="/interview/language-specific" className="flex items-center justify-center gap-2">
                  Start with Languages
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Quick Access */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-subtle" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-heading text-foreground">
              Popular <span className="gradient-text">Topics</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Jump straight to the most sought-after interview topics
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "JavaScript", link: "/interview/language-specific/javascript" },
              { name: "React", link: "/interview/language-specific/react" },
              { name: "Python", link: "/interview/language-specific/python" },
              { name: "Frontend", link: "/interview/by-profession/frontend" },
              { name: "Backend", link: "/interview/by-profession/backend" },
              { name: "Fullstack", link: "/interview/by-profession/fullstack" },
            ].map((topic, index) => (
              <Link
                key={index}
                href={topic.link}
                className="group glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className="font-semibold text-foreground group-hover:gradient-text transition-all">
                  {topic.name}
                </div>
                <ArrowRight className="w-4 h-4 mx-auto mt-2 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InterviewPage;
