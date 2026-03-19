import CodeChallenge from "@/components/CodeChallenge";
import { CodeChallengeData } from "@/constants";
import { Metadata } from "next";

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