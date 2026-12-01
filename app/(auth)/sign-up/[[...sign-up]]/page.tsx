import { Metadata } from "next";
import { CodeChallengeData, professions, tech } from "@/constants";
import { AuthShell } from "../../_components/AuthShell";
import { AuthSignUp } from "../../_components/AuthForms";

export const metadata: Metadata = {
  title: "Sign Up - Free Interview Prep",
  description: "Join DevVlt for free and ace your tech interviews with our tools!",
  keywords: "DevVlt sign up, free interview prep, developer registration",
  openGraph: {
    title: "Sign Up for DevVlt",
    description: "Start your interview prep journey with a free DevVlt account.",
    url: "https://www.devvlt.com/sign-up",
    type: "website",
  },
  robots: "noindex, follow",
};

/** Verifiable platform facts only — same sources as the landing TrustSection. */
function FactsStrip() {
  const liveRoles = professions.filter((p) => p.launched).length;
  const facts = [
    { stat: `${tech.length + liveRoles}`, label: "Question topics" },
    { stat: `${CodeChallengeData.length}`, label: "Coding challenges" },
    { stat: "$0", label: "To start" },
  ];
  return (
    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
      {facts.map((f) => (
        <div key={f.label} className="bg-navy-800/90 px-4 py-4">
          <dt className="text-xs text-slate-400">{f.label}</dt>
          <dd className="mt-1 text-2xl font-bold tracking-tight text-white">{f.stat}</dd>
        </div>
      ))}
    </dl>
  );
}

const SignUpPage = () => {
  return (
    <AuthShell
      eyebrow="Free account"
      title="Create your account"
      description="Start practicing in under a minute. No credit card required."
      agreementVerb="creating an account"
      panelTitle={
        <>
          Prepare for your next interview. <span className="text-teal-300">Start for free.</span>
        </>
      }
      panelDescription="Everything you need to prepare, in one place — from fundamentals to AI-powered mock interviews."
      highlights={[
        {
          title: "Free question library",
          body: "Answers with explanations and code examples, organized by technology and role.",
        },
        {
          title: "Hands-on coding practice",
          body: "Solve challenges in a browser editor and check them against test cases.",
        },
        {
          title: "Go further with AI",
          body: "Mock interviews and job-description-based prep with transparent credit pricing.",
        },
      ]}
      panelVisual={<FactsStrip />}
    >
      <AuthSignUp />
    </AuthShell>
  );
};

export default SignUpPage;
