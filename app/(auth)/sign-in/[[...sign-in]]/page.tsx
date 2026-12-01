import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CodeChallengeData, tech } from "@/constants";
import { AuthShell } from "../../_components/AuthShell";
import { AuthSignIn } from "../../_components/AuthForms";

export const metadata: Metadata = {
  title: "Sign In - Access Interview Prep",
  description: "Log in to DevVlt to start mastering coding & interview skills now!",
  keywords: "DevVlt login, interview prep sign in, developer account",
  openGraph: {
    title: "Sign In to DevVlt",
    description: "Access your interview prep hub by signing in to DevVlt.",
    url: "https://www.devvlt.com/sign-in",
    type: "website",
  },
  robots: "noindex, follow",
};

const challenge = CodeChallengeData.find((c) => c.id === "two-sum") ?? CodeChallengeData[0];

/** Small editor preview in the landing page's code-card style. */
function EditorPreview() {
  const tests = challenge.testCases.length;
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-800/80 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
        <span className="font-code ml-2 text-[11px] text-slate-400">{challenge.functionName}.js</span>
        <span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
          {challenge.difficulty}
        </span>
      </div>
      <pre className="font-code overflow-x-auto px-4 py-4 text-[12.5px] leading-6 text-slate-300">
        <code>
          <span className="text-teal-300">function</span> <span className="text-cyan-200">{challenge.functionName}</span>(nums, target) {"{"}
          {"\n"}  <span className="text-teal-300">const</span> seen = <span className="text-teal-300">new</span> Map();
          {"\n"}  <span className="text-slate-500">{"// your solution, saved where you left it"}</span>
          {"\n"}{"}"}
        </code>
      </pre>
      <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5 text-xs text-slate-300">
        <CheckCircle2 aria-hidden className="h-4 w-4 text-emerald-300" />
        {tests}/{tests} test cases passed
      </div>
    </div>
  );
}

const SignInPage = () => {
  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to DevVlt"
      description="Continue practicing interview questions and coding challenges."
      agreementVerb="signing in"
      panelTitle={
        <>
          Pick up right <span className="text-teal-300">where you left off.</span>
        </>
      }
      panelDescription="Your questions, challenges and AI practice sessions are waiting for you."
      highlights={[
        {
          title: "Real interview questions",
          body: `${tech.length} technologies and multiple job roles, with answers and code examples.`,
        },
        {
          title: `${CodeChallengeData.length} coding challenges`,
          body: "Run your solution against test cases right in the browser.",
        },
        {
          title: "AI mock interviews & job prep",
          body: "Practice out loud and get a plan tailored to a job description.",
        },
      ]}
      panelVisual={<EditorPreview />}
    >
      <AuthSignIn />
    </AuthShell>
  );
};

export default SignInPage;
