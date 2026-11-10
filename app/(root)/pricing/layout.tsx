import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Plans - AI Interview Prep Credits",
  description: "Choose the perfect plan for your interview preparation. Get AI-powered job prep, resume optimization, and unlimited practice questions. Plans start at $9/month with flexible credit packs available.",
  keywords: "interview prep pricing, AI interview cost, coding interview subscription, developer interview plans, job prep credits, resume optimization pricing, interview practice plans, DevVlt pricing",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.devvlt.com/pricing",
  },
  openGraph: {
    title: "Pricing Plans - AI Interview Prep | DevVlt",
    description: "Flexible pricing for interview success. Choose from Free, Basic ($9/mo), or Pro ($29/mo) plans. One-time credit packs also available.",
    url: "https://www.devvlt.com/pricing",
    type: "website",
    siteName: "DevVlt",
    images: [
      {
        url: "https://www.devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt Pricing Plans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DevVlt",
    creator: "@DevVlt",
    title: "Pricing Plans - AI Interview Prep | DevVlt",
    description: "Flexible pricing for interview success. Get AI-powered preparation starting at $9/month or purchase credit packs.",
    images: ["https://www.devvlt.com/images/og-default.jpg"],
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
