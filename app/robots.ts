import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        
        disallow: [
          "/admin/*",
          "/sign-in/*",
          "/sign-up/*",
          "/hub", 
        ],
      },
      {
        userAgent: "Googlebot",
        allow: [
          "/",
          "/blog/*",
          "/contact",
          "/terms-and-conditions",
          "/privacy-policy",
        ],
        disallow: [
          "/interview/*", 
          "/code-challenge",
          "/hub",
          "/admin/*",
          "/sign-in/*",
          "/sign-up/*",
        ],
      },
    ],
    sitemap: "https://www.devvlt.com/sitemap.xml",
    host: "https://www.devvlt.com",
  };
}