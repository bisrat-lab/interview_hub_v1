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
} from "lucide-react";
import Link from "next/link";

const InterviewTypeCard = () => {
  const interviewTypes = [
    {
      icon: <Code className="w-12 h-12 text-indigo-500" />,
      title: "Language-Specific Questions",
      description:
        "Master questions for languages like HTML, Java, JavaScript, CSS, and more.",
      buttonColor: "bg-indigo-600 hover:bg-indigo-700",
      likes: "2.3k",
      views: "15.7k",
      link: "/interview/language-specific",
    },
    {
      icon: <Laptop className="w-12 h-12 text-green-500" />,
      title: "Role-Based Questions",
      description:
        "Prep for roles like Frontend, Backend, Cybersecurity, and Fullstack.",
      buttonColor: "bg-green-600 hover:bg-green-700",
      likes: "1.8k",
      views: "12.4k",
      link: "/interview/by-profession",
    },
    {
      icon: <Users className="w-12 h-12 text-purple-500" />,
      title: "Daily Coding Challenges",
      description:
        "Solve daily challenges with instant feedback, all in one place.",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
      likes: "3.1k",
      views: "20.9k",
      link: "/code-challenge",
    },
    {
      icon: <Share2 className="w-12 h-12 text-pink-500" />,
      title: "Share Your Questions",
      description:
        "Contribute real interview questions to help the community grow.",
      buttonColor: "bg-pink-600 hover:bg-pink-700",
      likes: "1.5k",
      views: "9.8k",
      link: "/interview/by-profession/new",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {interviewTypes.map((type, index) => (
        <Card
          key={index}
          className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-0 flex flex-col h-full"
        >
          {/* Shading Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-${
              type.buttonColor.split("-")[1]
            }-500/10 to-transparent opacity-75 group-hover:opacity-100 transition-opacity duration-300`}
          />
          <div className="relative z-10 p-6 flex flex-col flex-grow text-center ">
            <div className=" flex flex-col items-center justify-between h-full">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {type.icon}
              </div>
              <div>
                {/* Title */}
                <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                  {type.title}
                </CardTitle>

                {/* Description */}
                <CardDescription className="text-gray-600 dark:text-gray-300 mb-6 text-sm flex-grow">
                  {type.description}
                </CardDescription>

                {/* Interactive Stats */}
                <div className="flex justify-center gap-6 mb-6">
                  <div className="flex items-center group-hover:text-red-500 transition-colors duration-300">
                    <Heart className="w-5 h-5 mr-2 text-red-500 group-hover:animate-pulse" />
                    <span className="text-sm font-medium">{type.likes}</span>
                  </div>
                  <div className="flex items-center group-hover:text-blue-500 transition-colors duration-300">
                    <Eye className="w-5 h-5 mr-2 text-blue-500 group-hover:animate-pulse" />
                    <span className="text-sm font-medium">{type.views}</span>
                  </div>
                </div>
              </div>
              {/* Get Started Button at Bottom */}
              <Button asChild
                className={`w-full ${type.buttonColor} text-white font-semibold py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 mt-auto  float-end`}
              >
               <Link href={type.link}>Get Started <ChevronRight className="ml-2 w-5 h-5" /></Link> 
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default InterviewTypeCard;
