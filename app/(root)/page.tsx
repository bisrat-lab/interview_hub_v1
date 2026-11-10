import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/seo/structured-data";
import RevealObserver from "@/components/landing/RevealObserver";
import LandingHero from "@/components/landing/LandingHero";
import FreeToolsSection from "@/components/landing/FreeToolsSection";
import TechnologyExplorer from "@/components/landing/TechnologyExplorer";
import RoleExplorer from "@/components/landing/RoleExplorer";
import HowItWorks from "@/components/landing/HowItWorks";
import AIFeaturesShowcase from "@/components/landing/AIFeaturesShowcase";
import TrustSection from "@/components/landing/TrustSection";
import LandingFAQ from "@/components/landing/LandingFAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import { FAQ_ITEMS } from "@/components/landing/faqData";

const title = "Free Developer Interview Questions & Coding Practice | DevVlt";
const description =
  "Prepare for your next tech interview for free. Practice JavaScript, React, and Next.js interview questions, role-based question sets, and coding challenges — then level up with AI mock interviews.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "free developer interview questions, software engineer interview preparation, frontend developer interview questions, JavaScript interview questions, React interview questions, coding challenges, AI mock interview practice",
  openGraph: {
    title: "DevVlt — Prepare for Your Next Tech Interview. Start for Free.",
    description:
      "Free interview questions by technology and job role, plus coding challenges with test cases. AI mock interviews when you're ready.",
    url: "https://www.devvlt.com/",
    siteName: "DevVlt",
    type: "website",
    images: [
      {
        url: "https://www.devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt — developer interview preparation hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevVlt — Prepare for Your Next Tech Interview. Start for Free.",
    description:
      "Free developer interview questions and coding challenges, with AI mock interviews when you're ready.",
    images: "https://www.devvlt.com/images/og-default.jpg",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://www.devvlt.com",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HomePage() {
  return (
    <div className="bg-background">
      <LandingHero />
      <FreeToolsSection />
      <TechnologyExplorer />
      <RoleExplorer />
      <HowItWorks />
      <AIFeaturesShowcase />
      <TrustSection />
      <LandingFAQ />
      <FinalCTA />

      <RevealObserver />
      <StructuredData
        data={[generateOrganizationSchema(), generateWebSiteSchema(), faqSchema]}
      />
    </div>
  );
}
