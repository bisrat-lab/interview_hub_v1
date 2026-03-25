import CodeChallenge from "@/components/CodeChallenge";
import { CodeChallengeData } from "@/constants";
import { Metadata } from "next";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { getAllChallengeProgress, getChallengeStats } from "@/lib/action/challengeProgress";

export const metadata: Metadata = {
  title: "Code Challenges - Practice Coding Problems | DevVlt",
  description: "Master coding interviews with DevVlt's curated collection of coding challenges. Practice JavaScript, Python, algorithms, data structures, and real-world problems with instant code execution.",
  keywords: "coding challenges, leetcode practice, algorithm problems, data structures, coding interview prep, programming challenges, developer practice, code execution, JavaScript challenges, Python challenges",
  robots: "index, follow",
  alternates: {
    canonical: "https://devvlt.com/code-challenge",
  },
  openGraph: {
    title: "Code Challenges - Practice Coding Problems | DevVlt",
    description: "Master coding interviews with curated challenges. Practice algorithms, data structures, and real-world problems with instant feedback.",
    url: "https://devvlt.com/code-challenge",
    type: "website",
    siteName: "DevVlt",
    images: [
      {
        url: "https://devvlt.com/images/og-default.jpg",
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
    title: "Code Challenges - Practice Coding Problems | DevVlt",
    description: "Master coding interviews with curated challenges. Practice algorithms, data structures, and real-world problems.",
    images: ["https://devvlt.com/images/og-default.jpg"],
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