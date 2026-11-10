// app/(root)/blog/page.tsx
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import Image from 'next/image';
import { connectToDatabase } from '@/lib/mongoDb/mongoose';
import Blog from '@/lib/models/blog.model';
import { Badge } from '@/components/ui/badge';
import { Metadata } from 'next';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata= {
  title: "Blog: Tech Tools, AI & Career Tips",
  description: "Discover tech tools, AI insights, productivity hacks, and expert career advice on the DevVlt Blog. Boost your developer skills now!",
  keywords: "tech tools, AI tools, AI use, productivity tips, tech career advice, expert developer tips, developer blog, interview tips",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.devvlt.com/blog",
  },
  openGraph: {
    title: "Blog: Tech Tools, AI & Career Tips",
    description: "Explore articles on tech tools, AI use, productivity, and career advice for developers at DevVlt.",
    url: "https://www.devvlt.com/blog",
    type: "website",
    images: [
      {
        url: "https://www.devvlt.com/images/og-blog-list.jpg", 
        width: 1200,
        height: 630,
        alt: "DevVlt Blog - Tech & AI Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevVlt Blog - Tech Tools & AI Tips",
    description: "Get the latest on tech tools, AI, productivity, and developer career advice from DevVlt!",
    images: "https://www.devvlt.com/images/og-blog-list.jpg", 
  },
};


const fetchAllBlogPosts = async () => {
  await connectToDatabase();
  const users = await Blog.find({}).lean();
  return JSON.parse(JSON.stringify(users)); 
};

export default async function BlogPage() {
  const blogPosts = await fetchAllBlogPosts();

  // Generate ItemList Schema for blog listing
  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "DevVlt Blog Posts",
    "description": "Technical articles, tutorials, and insights for developers",
    "numberOfItems": blogPosts.length,
    "itemListElement": blogPosts.slice(0, 20).map((post: any, index: number) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "BlogPosting",
        "headline": post.title,
        "url": `https://www.devvlt.com/blog/${post.slug}`,
        "datePublished": post.date,
        "description": post.content.replace(/<[^>]+>/g, '').substring(0, 150),
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 bg-background-light/80 dark:bg-background-dark/80 border-b border-primary-200/20 dark:border-primary-800/20 backdrop-blur-md z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary-700 dark:text-primary-300 tracking-wide">
            Blog
          </h1>
          <span className="text-sm font-medium text-muted-light dark:text-muted-dark bg-primary-100 dark:bg-primary-900/50 px-3 py-1 rounded-full">
            {blogPosts.length} Posts
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {blogPosts.length === 0 ? (
          <div className="text-center py-20 bg-background-light/50 dark:bg-background-dark/50 rounded-lg border border-primary-200/30 dark:border-primary-800/30">
            <h2 className="text-2xl font-semibold text-primary-700 dark:text-primary-300">
              No Posts Yet
            </h2>
            <p className="mt-2 text-muted-light dark:text-muted-dark">
              Stay tuned for fresh content!
            </p>
          </div>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post: any) => (
              <Link href={`/blog/${post.slug}`} key={post._id.toString()}>
                <Card className="group flex flex-col h-full bg-background-light dark:bg-background-dark border-0 rounded-2xl overflow-hidden shadow-md shadow-primary-200/20 dark:shadow-primary-900/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary-300/30 dark:hover:shadow-primary-800/30 hover:-translate-y-2">
                  {/* Image */}
                  {post.image && (
                    <div className="relative w-full h-64">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-fit rounded-t-2xl transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={true} // Preload first few images for better UX
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-300" />
                    </div>
                  )}
                  <CardHeader className="px-6 pt-6 pb-4">
                    <h2 className="text-xl font-bold text-primary-700 dark:text-primary-300 line-clamp-2 leading-tight tracking-tight">
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted-light/80 dark:text-muted-dark/80 mt-1">
                      {post.category}
                    </p>
                  </CardHeader>
                  <CardContent className="px-6 flex-1">
                    <p className="text-base text-muted-light dark:text-muted-dark line-clamp-3 leading-relaxed">
                      {post.content.replace(/<[^>]+>/g, '').substring(0, 150) + '...'}
                    </p>
                  </CardContent>
                  <CardFooter className="px-6 pb-6 flex justify-between items-center text-sm text-muted-light/70 dark:text-muted-dark/70">
                    <span className="font-medium text-gray-600">{post.date}</span>
                    <span className="bg-primary-600/10 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 px-2 py-1 rounded-md">
                      {post.readTime}
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* JSON-LD Structured Data */}
      <StructuredData data={blogListSchema} />
    </div>
  );
}