import Blog from "@/lib/models/blog.model";
import { MetadataRoute } from "next";
import { tech, professions } from "@/constants";

// Force dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';
export const revalidate = 3600; // Revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://devvlt.com";

  // Fetch blog posts
  let blogEntries: any[] = [];
  try {
    // Ensure database connection is established
    const { connectToDatabase } = await import("@/lib/mongoDb/mongoose");
    await connectToDatabase();

    const blogPosts = await Blog.find({}).lean().exec();
    blogEntries = blogPosts.map((post) => {
      // Safely handle date conversion
      let lastModified = new Date();
      try {
        if (post.updatedAt) {
          const parsedDate = new Date(post.updatedAt);
          if (!isNaN(parsedDate.getTime())) {
            lastModified = parsedDate;
          }
        }
      } catch (dateError) {
        console.error(`Invalid date for blog post ${post.slug}:`, dateError);
      }

      return {
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    });
  } catch (error) {
    console.error("Error fetching blog posts for sitemap:", error);
  }

  // Static public pages
  const publicPages = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/billing`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/ai/job-prep`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai/interview`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai/interview/history`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ai/job-prep/history`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/terms-conditions`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
  ];

  // Interview hub pages
  const interviewHubPages = [
    {
      url: `${baseUrl}/interview`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/interview/language-specific`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/interview/by-profession`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/code-challenge`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hub`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.7,
    },
  ];

  // Language-specific interview pages
  const languagePages = tech.map((item) => ({
    url: `${baseUrl}/interview/language-specific/${item.category.toLowerCase()}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Profession-specific interview pages
  const professionPages = professions.map((item) => ({
    url: `${baseUrl}/interview/by-profession/${item.category}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Language + Difficulty level pages (e.g., /interview/language-specific/javascript/easy)
  const languageDifficultyPages: any[] = [];
  const difficultyLevels = ["easy", "medium", "hard"];
  tech.forEach((item) => {
    difficultyLevels.forEach((level) => {
      languageDifficultyPages.push({
        url: `${baseUrl}/interview/language-specific/${item.category.toLowerCase()}/${level}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      });
    });
  });

  // Profession + Experience level pages (e.g., /interview/by-profession/frontend/junior)
  const professionLevelPages: any[] = [];
  const experienceLevels = ["junior", "mid", "senior"];
  professions.forEach((item) => {
    experienceLevels.forEach((level) => {
      professionLevelPages.push({
        url: `${baseUrl}/interview/by-profession/${item.category}/${level}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      });
    });
  });

  // Language + Type pages (e.g., /interview/language-specific/react/technical)
  const languageTypePages: any[] = [];
  const questionTypes = ["technical", "behavioral"];
  tech.forEach((item) => {
    questionTypes.forEach((type) => {
      languageTypePages.push({
        url: `${baseUrl}/interview/language-specific/${item.category.toLowerCase()}/${type}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      });
    });
  });

  // Profession + Type pages (e.g., /interview/by-profession/backend/technical)
  const professionTypePages: any[] = [];
  professions.forEach((item) => {
    questionTypes.forEach((type) => {
      professionTypePages.push({
        url: `${baseUrl}/interview/by-profession/${item.category}/${type}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      });
    });
  });

  // Hub pages for difficulty levels (e.g., /interview/difficulty/easy)
  const difficultyHubPages = difficultyLevels.map((level) => ({
    url: `${baseUrl}/interview/difficulty/${level}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Hub pages for question types (e.g., /interview/type/technical)
  const typeHubPages = questionTypes.map((type) => ({
    url: `${baseUrl}/interview/type/${type}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Combine all arrays
  return [
    ...publicPages,
    ...interviewHubPages,
    ...languagePages,
    ...professionPages,
    ...languageDifficultyPages,
    ...professionLevelPages,
    ...languageTypePages,
    ...professionTypePages,
    ...difficultyHubPages,
    ...typeHubPages,
    ...blogEntries,
  ];
}