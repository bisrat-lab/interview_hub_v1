import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  PlusCircle,
  Award,
  Edit,
  Baby,
  Rocket,
  Zap,
  Sword,
  Shield,
  Star,
  Crown,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { fetchCurrentUserQuestions } from "@/lib/user/action/userPost";
import { currentUser } from "@clerk/nextjs/server";

// Reward Level Function
export const getRewardLevel = (points: number) => {
  if (points < 20) return { level: "Rookie Coder", icon: <Baby className="w-6 h-6" /> };
  if (points < 50) return { level: "Code Explorer", icon: <Rocket className="w-6 h-6" /> };
  if (points < 100) return { level: "Bug Slayer", icon: <Zap className="w-6 h-6" /> };
  if (points < 200) return { level: "Algorithm Ninja", icon: <Sword className="w-6 h-6" /> };
  if (points < 500) return { level: "Stack Overflow Guru", icon: <Shield className="w-6 h-6" /> };
  if (points < 1000) return { level: "Code Wizard", icon: <Star className="w-6 h-6" /> };
  return { level: "Legendary Hacker", icon: <Crown className="w-6 h-6" /> };
};

const UserPostsPage = async () => {
  const user = await currentUser();
  const { userId } = await getCurrentUserRole();
  const { questions, totalPoints } = await fetchCurrentUserQuestions(userId);
  const { level, icon } = getRewardLevel(totalPoints);

  return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen antialiased py-12">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          asChild
          variant="outline"
          className="mb-8 rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
        >
          <Link href="/interview/by-profession">
            <ChevronLeft className="mr-2 w-5 h-5" /> Go Back
          </Link>
        </Button>

        {/* Dashboard Header */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-8 rounded-xl shadow-2xl mb-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10" />
          <div className="relative z-10">
            {/* Greeting */}
            <h1 className="text-3xl md:text-4xl font-extrabold mb-3 capitalize tracking-tight">
              Welcome Back, {user?.firstName}!
            </h1>
            <p className="text-gray-100 text-sm md:text-base mb-6 max-w-2xl">
              Share interview experiences, earn points, and level up your coding journey!
            </p>

            {/* Reward Points and Level */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/10 p-6 rounded-lg backdrop-blur-sm shadow-inner">
              {/* Points */}
              <div className="flex flex-col items-center text-center">
                <h2 className="text-lg font-semibold text-gray-50">Reward Points</h2>
                <p className="text-5xl font-bold mt-3 flex items-center gap-3">
                  <Award className="w-10 h-10 text-yellow-400 animate-pulse" /> {totalPoints}
                </p>
                <p className="text-sm text-gray-100 mt-2">
                  Next level at {totalPoints < 1000 ? getRewardLevel(totalPoints + 1).level.split(" ")[0] : "Max"}: {totalPoints < 20 ? 20 : totalPoints < 50 ? 50 : totalPoints < 100 ? 100 : totalPoints < 200 ? 200 : totalPoints < 500 ? 500 : totalPoints < 1000 ? 1000 : "Max"} points
                </p>
              </div>

              {/* Level */}
              <div className="flex flex-col items-center text-center">
                <h2 className="text-lg font-semibold text-gray-50">Your Level</h2>
                <Badge className="mt-2 text-lg py-2 px-4 bg-yellow-400 text-gray-900 hover:bg-yellow-500 transition-all duration-300">
                    {icon} <span className="ml-2">{level}</span>
                  </Badge>
                <p className="text-sm text-gray-100 mt-2">
                  {totalPoints < 1000 ? "Keep coding to unlock more ranks!" : "You’ve reached the top!"}
                </p>
              </div>
            </div>

            {/* Post Question Button */}
            <div className="mt-6 flex justify-center">
              <Button
                asChild
                className="bg-white text-indigo-600 hover:bg-gray-100 w-full md:w-auto px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link href="/interview/by-profession/new">
                  <PlusCircle className="mr-2 w-5 h-5" /> Post a Question
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Questions List */}
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
          My Posts
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {questions.map((question, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 flex flex-col h-full"
            >
              {/* Question */}
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-3 line-clamp-2">
                {question.question}
              </h2>

              {/* Answer (if available) */}
              {question.answer && (
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                  {question.answer}
                </p>
              )}

              {/* Metadata */}
              <div className="space-y-3 mt-auto">
                {/* Category */}
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-medium text-gray-700 dark:text-gray-200">Category:</span>{" "}
                  {question.category}
                </p>

                {/* Company */}
                {question.company && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-gray-700 dark:text-gray-200">Company:</span>{" "}
                    {question.company}
                  </p>
                )}

                {/* Status Badge */}
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-700 dark:text-gray-200">Status:</span>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      question.status === "Approved"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                        : question.status === "Rejected"
                        ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100"
                        : question.status === "Pending"
                        ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                    }`}
                  >
                    {question.status}
                  </span>
                </div>

                {/* Reward Badge (if approved) */}
                {question.status === "Approved" && (
                  <Badge className="mt-2 bg-indigo-600 text-white hover:bg-indigo-700 py-1 px-3 rounded-full">
                    <Star className="w-4 h-4 mr-1" /> +10 Points
                  </Badge>
                )}
                {question.status === "Rejected" && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                    Rejected: Duplicate or doesn’t meet guidelines. Try again!
                  </p>
                )}
              </div>

              {/* Edit Button */}
              {/* <Button
                asChild
                variant="outline"
                className="mt-4 w-full rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
              >
                <Link href={`/interview/edit/${question.id}`}>
                  <Edit className="mr-2 w-4 h-4" /> Edit Post
                </Link>
              </Button> */}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {questions.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
              No posts yet. Share your interview experiences to get started!
            </p>
            <Button
              asChild
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/by-profession/new">
                <PlusCircle className="mr-2 w-5 h-5" /> Post a Question
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default UserPostsPage;
// import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { ChevronLeft, PlusCircle, Award, Star, Edit } from "lucide-react";
// import Link from "next/link";
// import React from "react";
// import { fetchCurrentUserQuestions } from "@/lib/user/action/userPost";
// import { getRewardLevel } from "@/components/user/RewardLevel";
// import { currentUser } from "@clerk/nextjs/server";

// const UserPostsPage = async () => {
//   const user = await currentUser();
//   const { userId } = await getCurrentUserRole();
//   const { questions, totalPoints } = await fetchCurrentUserQuestions(userId);
//   const { level, icon } = getRewardLevel(totalPoints);

//   return (
//     <section className="bg-gray-50 dark:bg-gray-900 min-h-screen antialiased py-12">
//       <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//         {/* Back Button */}
//         <Button
//           asChild
//           variant="outline"
//           className="mb-8 rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
//         >
//           <Link href="/interview/by-profession">
//             <ChevronLeft className="mr-2 w-5 h-5" /> Go Back
//           </Link>
//         </Button>

//         {/* Dashboard Header */}
//         <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-8 rounded-xl shadow-lg mb-12 text-white relative overflow-hidden">
//           <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10" />
//           <div className="relative z-10">
//             {/* Greeting */}
//             <h1 className="text-3xl md:text-4xl font-extrabold mb-3 capitalize">
//               Welcome Back, {user?.firstName}!
//             </h1>
//             <p className="text-gray-100 text-sm md:text-base mb-6">
//               Share your interview experiences to earn points and climb the leaderboard!
//             </p>

//             {/* Reward Points and Level */}
//             <div className="flex flex-col md:flex-row justify-between items-center gap-6">
//               <div className="flex items-center gap-6 bg-white/10 p-6 rounded-lg backdrop-blur-sm w-full md:w-auto">
//                 <div className="text-center">
//                   <h2 className="text-lg font-semibold">Reward Points</h2>
//                   <p className="text-4xl font-bold mt-2 flex items-center justify-center gap-2">
//                     <Award className="w-8 h-8 text-yellow-400" /> {totalPoints}
//                   </p>
//                   <p className="text-sm text-gray-300 mt-2">
//                   Next level at {totalPoints < 1000 ? getRewardLevel(totalPoints + 1).level.split(" ")[0] : "Max"}: {totalPoints < 20 ? 20 : totalPoints < 50 ? 50 : totalPoints < 100 ? 100 : totalPoints < 200 ? 200 : totalPoints < 500 ? 500 : totalPoints < 1000 ? 1000 : "Max"} points
//                 </p>
//                 </div>
//                 <div className="text-center">
//                   <h2 className="text-lg font-semibold">Your Level</h2>
//                   <Badge className="mt-2 text-lg py-2 px-4 bg-yellow-400 text-gray-900 hover:bg-yellow-500 transition-all duration-300">
//                     {icon} <span className="ml-2">{level}</span>
//                   </Badge>
//                 </div>
//               </div>

//               {/* Post Question Button */}
//               <Button
//                 asChild
//                 className="bg-white text-indigo-600 hover:bg-gray-100 w-full md:w-auto px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
//               >
//                 <Link href="/interview/by-profession/new">
//                   <PlusCircle className="mr-2 w-5 h-5" /> Post a Question
//                 </Link>
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Questions List */}
//         <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
//           My Posts
//         </h1>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {questions.map((question, i) => (
//             <div
//               key={i}
//               className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 flex flex-col h-full"
//             >
//               {/* Question */}
//               <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-3 line-clamp-2">
//                 {question.question}
//               </h2>

//               {/* Answer (if available) */}
//               {question.answer && (
//                 <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
//                   {question.answer}
//                 </p>
//               )}

//               {/* Metadata */}
//               <div className="space-y-3 mt-auto">
//                 {/* Category */}
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   <span className="font-medium text-gray-700 dark:text-gray-200">Category:</span>{" "}
//                   {question.category}
//                 </p>

//                 {/* Company */}
//                 {question.company && (
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     <span className="font-medium text-gray-700 dark:text-gray-200">Company:</span>{" "}
//                     {question.company}
//                   </p>
//                 )}

//                 {/* Status Badge */}
//                 <div className="flex items-center gap-2">
//                   <span className="font-medium text-gray-700 dark:text-gray-200">Status:</span>
//                   <span
//                     className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
//                       question.status === "Approved"
//                         ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
//                         : question.status === "Rejected"
//                         ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100"
//                         : question.status === "Pending"
//                         ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100"
//                         : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
//                     }`}
//                   >
//                     {question.status}
//                   </span>
//                 </div>

//                 {/* Reward Badge (if approved) */}
//                 {question.status === "Approved" && (
//                   <Badge className="mt-2 bg-indigo-600 text-white hover:bg-indigo-700">
//                     <Star className="w-4 h-4 mr-1" /> +10 Points
//                   </Badge>
//                 )}
//                 {question.status === "Rejected" && (
//                   <p className="text-xs text-gray-500 dark:text-gray-400 italic">
//                     Rejected: Duplicate or doesn’t meet guidelines. Try again!
//                   </p>
//                 )}
//               </div>

//               {/* Edit Button */}
//               <Button
//                 asChild
//                 variant="outline"
//                 className="mt-4 w-full rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
//               >
//                 <Link href={`/interview/edit/${question.id}`}>
//                   <Edit className="mr-2 w-4 h-4" /> Edit Post
//                 </Link>
//               </Button>
//             </div>
//           ))}
//         </div>

//         {/* Empty State */}
//         {questions.length === 0 && (
//           <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
//             <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
//               No posts yet. Share your interview experiences to get started!
//             </p>
//             <Button
//               asChild
//               className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
//             >
//               <Link href="/by-profession/new">
//                 <PlusCircle className="mr-2 w-5 h-5" /> Post a Question
//               </Link>
//             </Button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default UserPostsPage;