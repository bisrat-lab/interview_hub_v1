import React from "react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  ChevronRight,
  Heart,
  Star,
  Code,
  Briefcase,
  Terminal,
  Code2,
  User,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { professions, tech } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import InterviewTypeCard from "@/components/InterviewTypeCard";
import StructuredData from "@/components/seo/StructuredData";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "DevVlt: Ultimate Interview Prep for Developers",
  description:
    "Master coding challenges & role-specific interview questions. Start free with DevVlt today!",
  keywords:
    "interview prep, coding challenges, developer jobs, tech interviews",
  openGraph: {
    title: "DevVlt: Your Ultimate Interview Prep Hub",
    description:
      "Ace tech interviews with tailored questions and coding practice. Join now!",
    url: "https://devvlt.com/",
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt Landing Page",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevVlt: Ultimate Interview Prep",
    description:
      "Prep for tech interviews with DevVlt's coding & question vault!",
    images: "https://devvlt.com/images/og-default.jpg",
  },
  robots: "index, follow",
};

const HomePage = () => {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section - Redesigned with split layout */}
      <section className="relative w-full overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 code-pattern opacity-50" />
        <div className="absolute inset-0 noise-overlay" />

        {/* Floating gradient orbs */}
        <div className="absolute top-20 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-20 left-10 w-80 h-80 gradient-secondary rounded-full blur-3xl opacity-20 animate-float delay-300" style={{animationDelay: '1.5s'}} />

        <div className="relative z-10 container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-24 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border animate-scale-in">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  Your Path to Success Starts Here
                </span>
              </div>

              <h1 className="text-display text-foreground animate-fade-in-up delay-100">
                Master Tech Interviews{" "}
                <span className="gradient-text">With Confidence</span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up delay-200">
                Access curated interview questions, role-specific guides, and hands-on coding
                challenges. Everything you need to land your dream developer job.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
                <Button
                  asChild
                  size="lg"
                  className="group gradient-primary text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href="/interview" className="flex items-center gap-2">
                    Get Started Free
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 py-6 text-base font-semibold border-2 hover:bg-muted transition-all duration-300"
                >
                  <Link href="/code-challenge" className="flex items-center gap-2">
                    <Terminal className="w-5 h-5" />
                    Try Code Challenge
                  </Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 animate-fade-in-up delay-400">
                {[
                  { value: "10K+", label: "Questions" },
                  { value: "15+", label: "Languages" },
                  { value: "20+", label: "Roles" },
                ].map((stat, index) => (
                  <div key={index} className="text-center lg:text-left">
                    <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Visual Element */}
            <div className="relative animate-fade-in-up delay-200">
              <div className="glass rounded-3xl p-8 backdrop-blur-xl border-2 border-border/50 shadow-2xl">
                <div className="space-y-4">
                  {/* Mock terminal/code window */}
                  <div className="flex items-center gap-2 pb-4 border-b border-border">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-xs text-muted-foreground ml-4">interview-prep.js</span>
                  </div>

                  <div className="space-y-3 font-mono text-sm">
                    <div className="animate-slide-in-left delay-400">
                      <span className="text-primary">const</span>{" "}
                      <span className="text-foreground">success</span> ={" "}
                      <span className="text-secondary">"preparation"</span>;
                    </div>
                    <div className="animate-slide-in-left delay-500">
                      <span className="text-primary">function</span>{" "}
                      <span className="text-accent">aceInterview</span>() {"{"}
                    </div>
                    <div className="pl-6 animate-slide-in-left delay-600">
                      <span className="text-primary">return</span>{" "}
                      <span className="text-secondary">"dream job"</span>;
                    </div>
                    <div className="animate-slide-in-left">{" }"}</div>
                  </div>

                  {/* Floating badges */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {["JavaScript", "React", "Python", "Node.js"].map((tech, idx) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20 animate-scale-in"
                        style={{ animationDelay: `${700 + idx * 100}ms` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 shadow-xl border border-border/50 animate-scale-in delay-500">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">90% Success Rate</div>
                    <div className="text-xs text-muted-foreground">Users get hired</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Redesigned with angled cards */}
      <section className="py-24 surface-1">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-heading text-foreground">
              Everything You Need to <span className="gradient-text">Excel</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive interview preparation tools designed for modern developers
            </p>
          </div>

          <InterviewTypeCard />
        </div>
      </section>

      {/* Language-Specific Section - Compact Grid Redesign */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-heading text-foreground">
              Master Your <span className="gradient-text">Tech Stack</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Deep-dive into language-specific interview questions
            </p>
          </div>

          {/* Compact Card Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 mb-8">
            {tech.slice(0, 8).map((item, index) => (
              <Link
                key={index}
                href={`/interview/language-specific/${item.category}`}
                className="group relative"
              >
                <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center text-center space-y-3">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={40}
                        height={40}
                        className="group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-semibold text-foreground group-hover:gradient-text transition-all duration-300">
                      {item.title}
                    </h3>

                    {/* Question Count Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                      <Code className="w-3.5 h-3.5" />
                      <span className="text-xs font-semibold">{item.questions} Qs</span>
                    </div>

                    {/* Likes (hidden on mobile, shown on hover) */}
                    <div className="hidden sm:flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                      <span className="text-xs font-medium text-muted-foreground">{item.likes} likes</span>
                    </div>
                  </div>

                  {/* Hover arrow indicator */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                    <ChevronRight className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All Button */}
          {tech.length > 8 && (
            <div className="text-center">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 py-6 text-base font-semibold border-2 hover:bg-muted transition-all duration-300"
              >
                <Link href="/interview/language-specific" className="flex items-center gap-2">
                  View All {tech.length} Languages
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Role-Based Section - Compact Grid Redesign */}
      <section className="py-24 surface-1 relative overflow-hidden">
        <div className="absolute inset-0 code-pattern opacity-20" />
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-heading text-foreground">
              Ace <span className="gradient-text">Role-Based</span> Interviews
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tailored questions for your target position
            </p>
          </div>

          {/* Compact Card Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 mb-8">
            {professions.slice(0, 8).map((item, index) => (
              <Link
                key={index}
                href={`/interview/by-profession/${item.category}`}
                className="group relative"
              >
                <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-secondary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 gradient-secondary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center text-center space-y-3">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={40}
                        height={40}
                        className="group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-semibold text-foreground group-hover:gradient-text transition-all duration-300 min-h-[2.5rem] flex items-center">
                      {item.title}
                    </h3>

                    {/* Question Count Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span className="text-xs font-semibold">
                        {item.questions > 0 ? `${item.questions} Qs` : 'Coming Soon'}
                      </span>
                    </div>

                    {/* Likes (hidden on mobile, shown on hover) */}
                    {item.likes > 0 && (
                      <div className="hidden sm:flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                        <span className="text-xs font-medium text-muted-foreground">{item.likes} likes</span>
                      </div>
                    )}
                  </div>

                  {/* Hover arrow indicator */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                    <ChevronRight className="w-4 h-4 text-secondary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All Button */}
          {professions.length > 8 && (
            <div className="text-center">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 py-6 text-base font-semibold border-2 hover:bg-muted transition-all duration-300"
              >
                <Link href="/interview/by-profession" className="flex items-center gap-2">
                  View All {professions.length} Roles
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Code Challenge Section - Redesigned with split layout */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-subtle" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-semibold">Live Coding Practice</span>
              </div>

              <h3 className="text-heading text-foreground">
                Master <span className="gradient-text">Coding Challenges</span>,
                Ace Your Interviews
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Solve real-world coding problems from top companies. Practice on our
                interactive platform with instant feedback across easy, medium, and hard
                difficulty levels. Build confidence and sharpen your skills!
              </p>

              <ul className="space-y-3">
                {[
                  "Real interview questions from FAANG companies",
                  "Interactive code editor with syntax highlighting",
                  "Instant test case validation",
                  "Difficulty progression from easy to hard",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                size="lg"
                className="gradient-primary text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Link href="/code-challenge" className="flex items-center gap-2">
                  Start Coding
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="glass rounded-3xl overflow-hidden shadow-2xl border-2 border-border/50">
                  <Image
                    src="/images/company/coding.png"
                    alt="Code Challenge Demo"
                    width={600}
                    height={400}
                    className="w-full h-auto"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl border border-border/50">
                  <div className="flex items-center gap-3">
                    <Terminal className="w-8 h-8 text-primary" />
                    <div>
                      <div className="text-sm font-semibold text-foreground">6 Languages</div>
                      <div className="text-xs text-muted-foreground">Supported</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Question Section */}
      <section className="py-24 surface-1">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-heading text-foreground">
                Your Ultimate <span className="gradient-text">Interview</span> Prep Hub
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Access thousands of interview questions organized by role and technology.
                Each question includes detailed answers, difficulty levels, code examples,
                and is categorized by type: Technical, Behavioral, and more.
              </p>

              <ul className="space-y-3">
                {[
                  "10,000+ curated interview questions",
                  "Detailed explanations and best practices",
                  "Code snippets with syntax highlighting",
                  "Filter by difficulty, type, and category",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-4 h-4 text-secondary" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="gradient-secondary text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href="/interview" className="flex items-center gap-2">
                    Explore Questions
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 py-6 text-base font-semibold border-2 hover:bg-muted transition-all duration-300"
                >
                  <Link href="/interview/by-profession/new" className="flex items-center gap-2">
                    Share a Question
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>

            <Card className="bg-card border-2 border-border hover:border-primary/50 rounded-2xl shadow-xl transition-all duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-semibold text-foreground">
                    Q: Explain JavaScript Closures
                  </CardTitle>
                  <Code2 className="w-6 h-6 text-primary flex-shrink-0" />
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                    JavaScript
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20">
                    Technical
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                    Medium
                  </span>
                </div>

                <CardDescription className="text-muted-foreground">
                  <strong className="text-foreground">Answer:</strong> Closures are functions
                  that retain access to their lexical scope, ideal for encapsulation and
                  creating private variables.
                </CardDescription>

                <div className="rounded-xl overflow-hidden border border-border">
                  <Image
                    src="/images/code.png"
                    alt="code example"
                    width={600}
                    height={400}
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Redesigned */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 code-pattern opacity-30" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-heading text-foreground">
              Loved by <span className="gradient-text">Developers</span> Worldwide
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands who've landed their dream jobs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Aditi Kamal",
                role: "Frontend Developer",
                quote:
                  "This platform got me so pumped for my interview—I nailed it and got the offer! The questions were exactly what I needed.",
                rating: 5,
              },
              {
                name: "Amanuel Zegeye",
                role: "Fullstack Developer",
                quote:
                  "Everything's laid out so clearly, it's like having a cheat sheet for success. Best interview prep resource I've used.",
                rating: 5,
              },
              {
                name: "Tizita Seifu",
                role: "Backend Developer",
                quote:
                  "Practicing here made me feel unstoppable—totally aced my tech rounds! The code challenges were particularly helpful.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="bg-card border-2 border-border hover:border-primary/50 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-500 fill-yellow-500"
                      />
                    ))}
                  </div>

                  <p className="text-foreground leading-relaxed">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold text-foreground">
                        {testimonial.name}
                      </CardTitle>
                      <CardDescription className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </CardDescription>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section - Redesigned */}
      <section className="py-24 surface-1">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-heading text-foreground">
              Where Our Community <span className="gradient-text">Thrives</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our platform has helped thousands of developers land roles at top-tier
              companies worldwide. Join a community that's shaping the future of tech.
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-8">
            {[
              { logo: "/images/company/amazon.svg", alt: "Amazon" },
              { logo: "/images/company/apple.svg", alt: "Apple" },
              { logo: "/images/company/paypal.svg", alt: "PayPal" },
              { logo: "/images/company/uber.svg", alt: "Uber" },
              { logo: "/images/company/google.svg", alt: "Google" },
              { logo: "/images/company/microsoft.svg", alt: "Microsoft" },
              { logo: "/images/company/netflix.svg", alt: "Netflix" },
              { logo: "/images/company/facebook.svg", alt: "Meta" },
              { logo: "/images/company/tesla.svg", alt: "Tesla" },
              { logo: "/images/company/linkedin.svg", alt: "LinkedIn" },
              { logo: "/icons/social/twitter.png", alt: "Twitter" },
            ].map((company, index) => (
              <div
                key={index}
                className="flex justify-center items-center p-4 rounded-xl hover:bg-muted transition-colors duration-300"
              >
                <Image
                  src={company.logo}
                  alt={company.alt}
                  width={48}
                  height={48}
                  className="object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Redesigned */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="absolute inset-0 code-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />

        {/* Animated orbs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float delay-300" style={{animationDelay: '1.5s'}} />

        <div className="container max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-display text-white mb-6">
            Start Preparing Today
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of developers who've aced their interviews with DevVlt.
            Your dream job is closer than you think.
          </p>

          <Button
            asChild
            size="lg"
            className="bg-white text-primary hover:bg-white/90 rounded-full px-10 py-7 text-lg font-bold shadow-2xl hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Link href="/interview" className="flex items-center gap-2">
              Get Started Free
              <ChevronRight className="w-6 h-6" />
            </Link>
          </Button>

          <p className="text-sm text-white/70 mt-6">
            No credit card required • Free forever
          </p>
        </div>
      </section>

      {/* JSON-LD Structured Data */}
      <StructuredData
        data={[generateOrganizationSchema(), generateWebSiteSchema()]}
      />
    </div>
  );
};

export default HomePage;
