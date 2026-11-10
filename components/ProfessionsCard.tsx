"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { toCategorySlug } from "@/lib/seo/site";
import {
  ArrowLeft,
  Briefcase,
  Eye,
  Flame,
  Heart,
  Star,
  ChevronRight,
  Search,
} from "lucide-react";
import { formatViews } from "@/utils/formatViews";
import { professions } from "@/constants";

const ProfessionsCard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [views, setViews] = useState<{ [key: string]: number }>({
    frontend: 15000,
    sp: 12000,
    mulesoft: 1450,
    backend: 20,
    fullstack: 330,
    software: 0,
    scientist: 0,
    cloud: 0,
    mobile: 0,
    uiux: 10,
    cybersecurity: 140,
    devops: 70,
  });

  const isPopular = (views: number, likes: number) =>
    views > 1000 || likes > 2000;
  const isTrending = (views: number, likes: number) =>
    views > 500 && views <= 1000;

  const filteredData = professions.filter((item) =>
    item.category.toLowerCase().includes(searchQuery.toLowerCase()),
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
              placeholder="Search roles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 pl-12 pr-4 py-6 rounded-full border-2 focus:border-secondary transition-all duration-300"
            />
          </div>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <p className="text-sm text-muted-foreground">
            Found {filteredData.length}{" "}
            {filteredData.length === 1 ? "role" : "roles"}
          </p>
        )}
      </div>

      {/* Compact Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredData.map((tech: any, i: any) => (
          <Link
            key={i}
            href={`/interview/by-profession/${toCategorySlug(tech.category)}`}
            className="group relative"
          >
            {/* Gradient Border Container */}
            <div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 group-hover:from-secondary/60 group-hover:via-secondary/40 group-hover:to-accent/60 transition-all duration-500 h-full shadow-sm group-hover:shadow-xl">
              {/* Inner Card */}
              <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl">
                {/* Inner shadow for depth */}
                <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 gradient-secondary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

                {/* Glow effect on hover */}
                <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-secondary/30 via-transparent to-accent/30 -z-10" />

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
                  <div className="w-20 h-20 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={tech.icon}
                      alt={tech.title}
                      width={50}
                      height={50}
                      className="group-hover:scale-110 group-hover:rotate-12 transition-all duration-300"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground group-hover:gradient-text transition-all duration-300 min-h-[3.5rem] flex items-center">
                    {tech.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {tech.description}
                  </p>

                  {/* Stats Row */}
                  <div className="flex items-center justify-center gap-4 pt-2">
                    {tech.likes > 0 && (
                      <>
                        <div className="flex items-center gap-1.5">
                          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                          <span className="text-sm font-semibold text-foreground">
                            {tech.likes}
                          </span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-border" />
                      </>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-secondary" />
                      <span className="text-sm font-semibold text-foreground">
                        {tech.questions > 0
                          ? `${tech.questions} Qs`
                          : "Coming Soon"}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2 w-full">
                    <div className="gradient-primary text-white rounded-full px-2 py-2 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                      {tech.questions > 0 ? "Start Practicing" : "View Details"}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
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
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No roles found
          </h3>
          <p className="text-muted-foreground">
            Try searching with a different term
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfessionsCard;
