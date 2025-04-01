"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input"; // Shadcn UI Input
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"; // Shadcn UI Card
import { Button } from "@/components/ui/button"; // Shadcn UI Button
import Image from "next/image";
import Link from "next/link";
import { BackpackIcon, Code, Eye, FileQuestion, Flame, Heart, Star } from "lucide-react";
import { formatViews } from "@/utils/formatViews";
import { professions } from "@/constants";



const ProfessionsCard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [views, setViews] = useState<{ [key: string]: number }>({
    frontend: 15000,
    sp : 12000,
    mulesoft : 1450,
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
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div>
      {/* Search Bar */}
      <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
  <Button asChild className="w-full sm:w-auto">
    <Link href={"/interview"} className="flex items-center gap-2">
      {/* Replace with your back icon component */}
      <BackpackIcon className="w-5 h-5" />
      <span>Category</span>
    </Link>
  </Button>

  <Input
    type="text"
    placeholder="Search categories..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="w-full sm:w-64 lg:w-80 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

      {/* Grid Layout for Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredData.map((tech: any, i:any) => (
          <Card
            key={i}
            className="hover:shadow-lg transition-shadow text-center p-6 flex flex-col items-center relative dark:bg-slate-900"
          >
            {/* Popular or Trending Badge */}
            {(isPopular(views[tech.category], tech.likes) ||
              isTrending(views[tech.category], tech.likes)) && (
              <div className="absolute top-2 right-2">
                {isPopular(views[tech.category], tech.likes) && (
                  <span className="bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center">
                    <Star className="w-3 h-3 mr-1" /> Popular
                  </span>
                )}
                {isTrending(views[tech.category], tech.likes) && (
                  <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center">
                    <Flame className="w-3 h-3 mr-1" /> Trending
                  </span>
                )}
              </div>
            )}
            <div className="absolute top-2 left-2 gap-1 flex items-center font-thin ">
              <Eye className="h-4 w-4" />
              <span className="text-xs"> {formatViews(views[tech.category] || 0)}</span>
            </div>
            <div className="flex justify-center border w-fit p-3 rounded-md mb-3">
              <Image
                src={tech.icon}
                alt="tech_icon"
                width={50}
                height={50}
                className=" hover:scale-125 duration-200 hover:rotate-12 "
              />
            </div>
            <CardTitle className="text-xl font-semibold mb-2">
              {tech.title}
            </CardTitle>
            <CardDescription className="text-sm  mb-4">
              {tech.description}
            </CardDescription>
            <CardContent>
              <div className="flex justify-center space-x-4">
                <div className="flex items-center">
                  <Heart className="w-5 h-5 text-red-500" />
                  <span className="ml-2 text-sm">{tech.likes}</span>
                </div>
                <div className="flex items-center">
                  <Code className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex items-center">
                  <FileQuestion className="w-5 h-5 text-green-700" />
                  <span className="text-sm">{tech.questions} </span>
                </div>
              </div>
            </CardContent>
            <Button className="w-full" asChild>
              <Link href={`/interview/by-profession/${tech.category}`}>Start Practicing</Link>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProfessionsCard;
