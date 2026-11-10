import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import Blog from "@/lib/models/blog.model";

export async function GET() {
  try {
    await connectToDatabase();
    const blogPosts = await Blog.find({}).sort({ date: -1 }).lean();

    const baseUrl = "https://www.devvlt.com";
    const rssDate = new Date().toUTCString();

    const rssItems = blogPosts
      .map((post: any) => {
        const postUrl = `${baseUrl}/blog/${post.slug}`;
        const postDate = new Date(post.date).toUTCString();
        const description = post.content
          .replace(/<[^>]+>/g, "")
          .substring(0, 300)
          .trim() + "...";

        return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description><![CDATA[${description}]]></description>
      <pubDate>${postDate}</pubDate>
      <category>${post.category}</category>
      ${post.image ? `<enclosure url="${post.image}" type="image/jpeg" />` : ""}
    </item>`;
      })
      .join("");

    const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>DevVlt Blog - Tech Tools, AI & Career Tips</title>
    <link>${baseUrl}/blog</link>
    <description>Discover tech tools, AI insights, productivity hacks, and expert career advice on the DevVlt Blog. Boost your developer skills now!</description>
    <language>en-US</language>
    <lastBuildDate>${rssDate}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${baseUrl}/icon.png</url>
      <title>DevVlt</title>
      <link>${baseUrl}</link>
    </image>
    <category>Technology</category>
    <category>Developer Tools</category>
    <category>Career Advice</category>
    ${rssItems}
  </channel>
</rss>`;

    return new Response(rssFeed, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Error generating RSS feed:", error);
    return new Response("Error generating RSS feed", { status: 500 });
  }
}
