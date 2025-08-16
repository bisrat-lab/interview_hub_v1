import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClerkProvider } from "@clerk/nextjs";
import ChatWidget from "@/components/ChatWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata export (without viewport)
export const metadata: Metadata = {
  title: {
    default: "DevVlt - #1 Developer Interview Vault",
    template: "%s | DevVlt",
  },
  description: "Ace tech interviews with DevVlt’s role-specific questions, language-specific challenges, and coding practice resources.",
  keywords: "developer interview prep, coding challenges, tech interview questions, DevVlt",
  robots: "index, follow",
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
  openGraph: {
    siteName: "DevVlt",
    title: "DevVlt - #1 Developer Interview Vault",
    description: "Prepare for tech interviews with real-world questions and coding challenges on DevVlt.",
    type: "website",
    url: "https://devvlt.com",
    images: [
      {
        url: "https://devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt - Developer Interview Prep",
      },
    ],
  },
  twitter: {
    site: "@DevVlt",
    creator: "@DevVlt",
    card: "summary_large_image",
    title: "DevVlt - #1 Developer Interview Vault",
    description: "Ace your next tech interview with DevVlt’s real questions and coding practice.",
    images: "https://devvlt.com/images/og-default.jpg",
  },
};

// Separate Viewport export
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div>
              <main>{children}</main>
              {/* <ChatWidget/> */}
            </div>
          </ThemeProvider>
        </body>
        
      </html>
    </ClerkProvider>
  );
}
