// app/(root)/blog/[slug]/page.tsx
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import {
  fetchBlogPostBySlug,
  fetchAllBlogPosts,
} from "@/lib/admin/actions/blog";

import { notFound } from "next/navigation";
import { RelatedTopics } from "@/components/RelatedTopics";
import { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/seo/structured-data";
import Breadcrumb from "@/components/seo/Breadcrumb";

// Dynamic Metadata Generation
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blogPost = await fetchBlogPostBySlug(slug);

  if (!blogPost) {
    return {
      title: "Blog Post Not Found",
      description: "This blog post doesn’t exist on DevVlt.",
      robots: "noindex",
    };
  }

  const title = blogPost.title;
  // Create a short excerpt from content if no explicit excerpt exists
  const description =
    blogPost.content.replace(/<[^>]+>/g, "").substring(0, 150) +
    "..." || // Strips HTML and limits to 150 chars
    "Explore tech tools, AI insights, and career tips in this DevVlt blog post.";
  const imageUrl = blogPost.image || "https://www.devvlt.com/images/og-default.jpg";

  return {
    title,
    description,
    keywords: `${blogPost.title.toLowerCase()}, tech tools, AI tools, productivity hacks, tech career advice, expert tips, developer blog, interview tips`,
    robots: "index, follow", // Public page, allow indexing
    alternates: { canonical: `https://www.devvlt.com/blog/${slug}` },
    openGraph: {
      title: `${blogPost.title} - DevVlt Blog`,
      description,
      url: `https://www.devvlt.com/blog/${slug}`,
      type: "article",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${blogPost.title} - DevVlt Blog Post`,
        },
      ],
      authors: "DevVlt Team",
      publishedTime : new Date(blogPost.date).toISOString(),
      section :blogPost.category,
    },
    twitter: {
      card: "summary_large_image",
      title: `${blogPost.title} - DevVlt Blog`,
      description,
      images: imageUrl,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blogPost = await fetchBlogPostBySlug(slug);
  const allPosts = await fetchAllBlogPosts();

  if (!blogPost) {
    notFound(); // Redirect to 404 page if post not found
  }

  // Generate Article Schema
  const articleSchema = generateArticleSchema({
    title: blogPost.title,
    description: blogPost.content.replace(/<[^>]+>/g, "").substring(0, 150),
    datePublished: new Date(blogPost.date).toISOString(),
    dateModified: new Date(blogPost.date).toISOString(),
    authorName: "DevVlt Team",
    image: blogPost.image || "https://www.devvlt.com/images/og-default.jpg",
    url: `https://www.devvlt.com/blog/${slug}`,
  });

  // Generate Breadcrumb Schema
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.devvlt.com/" },
    { name: "Blog", url: "https://www.devvlt.com/blog" },
    { name: blogPost.title, url: `https://www.devvlt.com/blog/${slug}` },
  ]);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 bg-background-light/80 dark:bg-background-dark/80 border-b border-primary-200/20 dark:border-primary-800/20 backdrop-blur-md z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <Link href="/blog">
            <Button
              variant="ghost"
              className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-base font-medium"
            >
              ← Back to Blog
            </Button>
          </Link>
          <span className="text-sm text-muted-light dark:text-muted-dark">
            {blogPost.readTime}
          </span>
        </div>
      </header>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: blogPost.title, href: `/blog/${slug}` },
          ]}
        />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 grid lg:grid-cols-3 gap-12">
        {/* Article */}
        <article className="lg:col-span-2">
          {blogPost.image && (
            <div className="relative w-full h-96 mb-8 rounded-2xl overflow-hidden shadow-lg shadow-primary-200/30 dark:shadow-primary-900/30">
              <Image
                src={blogPost.image}
                alt={blogPost.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-bold text-primary-700 dark:text-primary-300 mb-6 leading-tight tracking-tight">
            {blogPost.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-muted-light dark:text-muted-dark mb-8">
            <span>{blogPost.date}</span>
            <span className="bg-primary-600/10 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 px-2 py-1 rounded-md">
              {blogPost.category}
            </span>
            <span>{blogPost.readTime}</span>
          </div>
          <div
            className="prose prose-lg dark:prose-invert max-w-none text-text-light dark:text-text-dark prose-headings:text-primary-700 dark:prose-headings:text-primary-300 prose-p:leading-relaxed prose-a:text-primary-600 dark:prose-a:text-primary-400 prose-a:underline hover:prose-a:no-underline"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            <RelatedTopics currentSlug={slug} posts={allPosts} />
          </div>
        </aside>
      </div>

      {/* JSON-LD Structured Data */}
      <StructuredData data={[articleSchema, breadcrumbSchema]} />
    </div>
  );
}
