"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { toCategorySlug } from "@/lib/seo/site";
import {
  ArrowLeft,
  Code,
  Eye,
  Flame,
  Heart,
  Star,
  ChevronRight,
  Search,
} from "lucide-react";
import { formatViews } from "@/utils/formatViews";
const tech = [
  {
    icon: "/icons/tech/html.svg",
    category: "HTML",
    title: "HTML",
    questions: 120,
    likes: 150,
    description:
      "Crush your HTML interviews! Practice 120+ questions with detailed answers and real-world code examples to master web development fundamentals.",
  },
  {
    icon: "/icons/tech/css.svg",
    category: "CSS",
    title: "CSS",
    questions: 95,
    likes: 130,
    description:
      "Ace your CSS interviews! Explore 95+ questions with solutions and practical code snippets to level up your styling skills.",
  },
  {
    icon: "/icons/tech/javascript.svg",
    category: "Javascript",
    title: "JavaScript",
    questions: 200,
    likes: 300,
    description:
      "Dominate JavaScript interviews! Solve 200+ questions with expert answers and code examples to sharpen your coding skills.",
  },
  {
    icon: "/icons/tech/react.svg",
    category: "React",
    title: "React",
    questions: 180,
    likes: 250,
    description:
      "Excel in React interviews! Practice 180+ questions with detailed explanations and hands-on code examples to build dynamic UIs.",
  },
  {
    icon: "/icons/tech/java.svg",
    category: "Java",
    title: "Java",
    questions: 180,
    likes: 250,
    description:
      "Master Java interviews! Tackle 180+ questions with clear answers and practical code samples to showcase your programming expertise.",
  },
  {
    icon: "/icons/tech/nextjs.svg",
    category: "Next",
    title: "Next.js",
    questions: 180,
    likes: 250,
    description:
      "Stand out in Next.js interviews! Solve 180+ questions with in-depth answers and real-world code examples to build fast, scalable apps.",
  },
  {
    icon: "/icons/tech/node.svg",
    category: "Node",
    title: "Node.js",
    questions: 180,
    likes: 250,
    description:
      "Conquer Node.js interviews! Practice 180+ questions with detailed solutions and code snippets to ace backend development.",
  },
  {
    icon: "/icons/tech/python.svg",
    category: "Python",
    title: "Python",
    questions: 105,
    likes: "2.5k",
    description:
      "Excel in Python interviews! Solve 105+ questions with expert answers and practical code examples to showcase your coding prowess.",
  },
  {
    icon: "/icons/tech/angular.svg",
    category: "Angular",
    title: "Angular",
    questions: 105,
    likes: "3.5k",
    description:
      "Ace Angular interviews! Practice 105+ questions with detailed explanations and real-world code examples to build robust applications.",
  },
  {
    icon: "/icons/tech/git.svg",
    category: "Git",
    title: "Git",
    questions: 60,
    likes: "1.5k",
    description:
      "Master Git interviews! Solve 60+ questions with clear answers and practical examples to demonstrate your version control expertise.",
  },
  {
    icon: "/icons/tech/sql.svg",
    category: "SQL",
    title: "SQL",
    questions: 60,
    likes: "1.5k",
    description:
      "Ace SQL interviews! Solve 60+ questions with detailed answers and real-world examples to master database querying and management.",
  },
];

const InterviewCard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [views, setViews] = useState<{ [key: string]: number }>({
    HTML: 1000,
    CSS: 800,
    JavaScript: 1500,
    React: 1200,
    Java: 900,
    Next: 1100,
    Node: 950,
    Python: 1300,
    Angular: 1400,
    Git: 700,
    SQL: 1300,
  });

  const isPopular = (views: number, likes: number) =>
    views > 1000 || likes > 2000;
  const isTrending = (views: number, likes: number) =>
    views > 500 && views <= 1000;

  // Filter data based on search query
  const filteredData = tech.filter((item) =>
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative">
      {/* Header Section */}
      <div className="mb-8 space-y-6">
        {/* Back Button + Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-6 border-2 hover:bg-muted transition-all duration-300"
          >
            <Link href="/interview" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Categories</span>
            </Link>
          </Button>

          {/* Search Bar */}
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search languages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 pl-12 pr-4 py-6 rounded-full border-2 focus:border-primary transition-all duration-300"
            />
          </div>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <p className="text-sm text-muted-foreground">
            Found {filteredData.length} {filteredData.length === 1 ? 'language' : 'languages'}
          </p>
        )}
      </div>

      {/* Compact Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredData.map((tech: any, i) => (
          <Link
            key={i}
            href={`/interview/language-specific/${toCategorySlug(tech.category)}`}
            className="group relative"
          >
            {/* Gradient Border Container */}
            <div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 group-hover:from-primary/60 group-hover:via-primary/40 group-hover:to-accent/60 transition-all duration-500 h-full shadow-sm group-hover:shadow-xl">
              {/* Inner Card */}
              <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl">
                {/* Inner shadow for depth */}
                <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

                {/* Glow effect on hover */}
                <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 -z-10" />

              {/* Popular/Trending Badge */}
              {(isPopular(views[tech.category], tech.likes) ||
                isTrending(views[tech.category], tech.likes)) && (
                <div className="absolute top-3 right-3 z-10">
                  {isPopular(views[tech.category], tech.likes) && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-500/90 backdrop-blur-sm text-white text-xs font-semibold shadow-lg">
                      <Star className="w-3 h-3 fill-white" />
                      Popular
                    </span>
                  )}
                  {isTrending(views[tech.category], tech.likes) && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/90 backdrop-blur-sm text-white text-xs font-semibold shadow-lg">
                      <Flame className="w-3 h-3 fill-white" />
                      Trending
                    </span>
                  )}
                </div>
              )}

              {/* Views Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass border border-border/50 text-xs font-medium text-foreground">
                  <Eye className="w-3 h-3" />
                  {formatViews(views[tech.category] || 0)}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center text-center space-y-4 pt-8">
                {/* Icon */}
                <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={tech.icon}
                    alt={tech.title}
                    width={50}
                    height={50}
                    className="group-hover:scale-110 group-hover:rotate-12 transition-all duration-300"
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                  {tech.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {tech.description}
                </p>

                {/* Stats Row */}
                <div className="flex items-center justify-center gap-4 pt-2">
                  <div className="flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                    <span className="text-sm font-semibold text-foreground">{tech.likes}</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-border" />
                  <div className="flex items-center gap-1.5">
                    <Code className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">{tech.questions} Qs</span>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-2 w-full">
                  <div className="w-full gradient-primary text-white font-semibold rounded-full px-6 py-3 text-sm shadow-md group-hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                    Start Practicing
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
            {/* Close gradient border container */}
            </div>
          </Link>
        ))}
      </div>

      {/* No Results */}
      {filteredData.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-full glass mx-auto mb-4 flex items-center justify-center">
            <Search className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">No languages found</h3>
          <p className="text-muted-foreground">
            Try searching with a different term
          </p>
        </div>
      )}
    </div>
  );
};

export default InterviewCard;
