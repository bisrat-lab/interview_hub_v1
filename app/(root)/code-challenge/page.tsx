import CodeChallenge from "@/components/CodeChallenge";
import { CodeChallengeData } from "@/constants";
import { Metadata } from "next";

export const codeChallengeMetadata: Metadata = {
  title: "Coding Challenges - DevVlt Interview Prep",
  description: "Solve daily coding challenges on DevVlt to ace tech interviews!",
  keywords: "coding challenges, interview coding prep, developer practice",
  openGraph: {
    title: "DevVlt Coding Challenges",
    description: "Practice real-world coding problems with DevVlt.",
    url: "https://devvlt.com/code-challenge",
    type: "website",
  },
  robots: "noindex, nofollow"
};

const CodeChallengePage = () => {
  return (
    <div  className="bg-gray-10 dark:bg-slate-900">
     <div className=" py-4 max-w-7xl mx-auto ">

      <CodeChallenge challenges={CodeChallengeData} />
     </div>
    </div>
  );
};

export default CodeChallengePage;