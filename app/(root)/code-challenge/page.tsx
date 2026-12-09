import CodeChallenge from "@/components/CodeChallenge";
import { CodeChallengeData } from "@/constants";
import { Metadata } from "next";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { getAllChallengeProgress, getChallengeStats } from "@/lib/action/challengeProgress";

export const metadata: Metadata = {
  title: "Code Challenges - Practice Coding Problems",
  description: "Master coding interviews with DevVlt's curated collection of coding challenges. Practice JavaScript, Python, algorithms, data structures, and real-world problems with instant code execution.",
  keywords: "coding challenges, leetcode practice, algorithm problems, data structures, coding interview prep, programming challenges, developer practice, code execution, JavaScript challenges, Python challenges",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.devvlt.com/code-challenge",
  },
  openGraph: {
    title: "Code Challenges - Practice Coding Problems",
    description: "Master coding interviews with curated challenges. Practice algorithms, data structures, and real-world problems with instant feedback.",
    url: "https://www.devvlt.com/code-challenge",
    type: "website",
    siteName: "DevVlt",
    images: [
      {
        url: "https://www.devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt Code Challenges",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevVlt",
    creator: "@DevVlt",
    title: "Code Challenges - Practice Coding Problems",
    description: "Master coding interviews with curated challenges. Practice algorithms, data structures, and real-world problems.",
    images: ["https://www.devvlt.com/images/og-default.jpg"],
  },
};

const CodeChallengePage = async () => {
  // Get user authentication status
  const { userId } = await getCurrentUserRole();

  // Fetch user progress if authenticated
  let userProgress = null;
  let userStats = null;

  if (userId) {
    const progressResult = await getAllChallengeProgress();
    const statsResult = await getChallengeStats();

    if (progressResult.success && 'data' in progressResult) {
      userProgress = progressResult.data;
    }

    if (statsResult.success && 'data' in statsResult) {
      userStats = statsResult.data;
    }
  }

  return (
    <div className="bg-gray-10 dark:bg-slate-900">
      <div className="py-4 max-w-7xl mx-auto">
        {/* Server-rendered page heading (the client app below starts at h2). */}
        <header className="px-2 pt-2 md:px-10 md:pt-6">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Coding Challenges: Practice Problems with Test Cases
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-gray-600 dark:text-gray-300 sm:text-base">
            Solve {CodeChallengeData.length} interview-style coding problems and run your solution
            against test cases in the browser editor.
          </p>
        </header>
        <CodeChallenge
          challenges={CodeChallengeData}
          userProgress={userProgress}
          userStats={userStats}
          isAuthenticated={!!userId}
        />
      </div>
    </div>
  );
};

export default CodeChallengePage;