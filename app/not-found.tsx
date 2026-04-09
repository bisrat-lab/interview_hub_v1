import Image from 'next/image';
import Link from 'next/link';
import { Home, Search, BookOpen, Code, ArrowRight, Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description: "The page you're looking for doesn't exist. Explore our interview questions, coding challenges, and AI-powered prep resources.",
  robots: "noindex, nofollow",
};

const NotFoundPage = () => {
  // Log 404 for analytics tracking
  if (typeof window !== 'undefined') {
    console.log('[404] Page not found:', window.location.pathname);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 star-bg overflow-hidden relative px-4">
      {/* Floating Celestial Bodies */}
      <Image alt='moon' src='/moon.svg' height={300} width={300} className="moon absolute animate-float-moon"/>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 gradient-primary rounded-full blur-3xl opacity-10" />
        <div className="absolute bottom-20 right-10 w-96 h-96 gradient-secondary rounded-full blur-3xl opacity-10" />
      </div>

      {/* Main Content */}
      <div className="max-w-2xl w-full text-center relative z-10 animate-fade-in">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-bold gradient-text leading-none">
            404
          </h1>
        </div>

        {/* Glass card with message */}
        <div className="glass rounded-2xl p-8 md:p-12 border border-border/50 shadow-2xl mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Page Not Found
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            This page is orbiting somewhere else. Let's get you back on track to ace your interviews.
          </p>

          {/* Primary CTA */}
          <Link href="/">
            <button className="gradient-primary text-white rounded-full px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto mb-6">
              <Home className="w-5 h-5" />
              Return to Homepage
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <Link href="/interview" className="group">
              <div className="p-4 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-background/50">
                <BookOpen className="w-8 h-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-1">Interview Questions</h3>
                <p className="text-xs text-muted-foreground">10K+ questions</p>
              </div>
            </Link>

            <Link href="/code-challenge" className="group">
              <div className="p-4 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-background/50">
                <Code className="w-8 h-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-1">Coding Challenges</h3>
                <p className="text-xs text-muted-foreground">Practice live coding</p>
              </div>
            </Link>

            <Link href="/ai/job-prep" className="group">
              <div className="p-4 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-background/50">
                <Zap className="w-8 h-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-1">AI Job Prep</h3>
                <p className="text-xs text-muted-foreground">Personalized prep</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Additional help text */}
        <p className="text-sm text-muted-foreground">
          Need help? <Link href="/contact" className="text-primary hover:underline font-medium">Contact us</Link> or explore our{" "}
          <Link href="/pricing" className="text-primary hover:underline font-medium">pricing plans</Link>.
        </p>
      </div>
    </div>
  );
};

export default NotFoundPage;