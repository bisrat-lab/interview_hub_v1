"use client";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Code,
  Laptop,
  Users,
  Share2,
  ChevronRight,
  Heart,
  Eye,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const InterviewTypeCard = () => {
  const interviewTypes = [
    {
      icon: <Code className="w-10 h-10" />,
      title: "Language-Specific Questions",
      description:
        "Master questions for languages like HTML, Java, JavaScript, CSS, and more.",
      gradient: "gradient-primary",
      color: "primary",
      likes: "2.3k",
      views: "15.7k",
      link: "/interview/language-specific",
    },
    {
      icon: <Laptop className="w-10 h-10" />,
      title: "Role-Based Questions",
      description:
        "Prep for roles like Frontend, Backend, Cybersecurity, and Fullstack.",
      gradient: "gradient-secondary",
      color: "secondary",
      likes: "1.8k",
      views: "12.4k",
      link: "/interview/by-profession",
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Daily Coding Challenges",
      description:
        "Solve daily challenges with instant feedback, all in one place.",
      gradient: "gradient-accent",
      color: "accent",
      likes: "3.1k",
      views: "20.9k",
      link: "/code-challenge",
    },
    {
      icon: <Share2 className="w-10 h-10" />,
      title: "Share Your Questions",
      description:
        "Contribute real interview questions to help the community grow.",
      gradient: "gradient-primary",
      color: "primary",
      likes: "1.5k",
      views: "9.8k",
      link: "/interview/by-profession/new",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {interviewTypes.map((type, index) => (
        <Card
          key={index}
          className="group relative overflow-hidden bg-card border-2 border-border hover:border-primary/50 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full"
        >
          {/* Gradient Background Overlay */}
          <div className={`absolute inset-0 ${type.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

          {/* Content */}
          <div className="relative z-10 p-6 flex flex-col flex-grow">
            {/* Icon Container */}
            <div className="mb-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${type.color}/10 text-${type.color} group-hover:scale-110 transition-transform duration-300`}>
                {type.icon}
              </div>
            </div>

            {/* Title */}
            <CardTitle className="text-xl font-semibold text-foreground mb-3 group-hover:gradient-text transition-all duration-300">
              {type.title}
            </CardTitle>

            {/* Description */}
            <CardDescription className="text-muted-foreground mb-6 flex-grow leading-relaxed">
              {type.description}
            </CardDescription>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-6 pb-6 border-b border-border">
              <div className="flex items-center gap-2 group-hover:scale-105 transition-transform duration-300">
                <Heart className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-foreground">{type.likes}</span>
              </div>
              <div className="flex items-center gap-2 group-hover:scale-105 transition-transform duration-300">
                <Eye className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">{type.views}</span>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              asChild
              className={`w-full ${type.gradient} text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
            >
              <Link href={type.link} className="flex items-center justify-center gap-2">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Corner Accent */}
          <div className={`absolute top-0 right-0 w-24 h-24 ${type.gradient} opacity-10 rounded-bl-full`} />
        </Card>
      ))}
    </div>
  );
};

export default InterviewTypeCard;
