// app/(root)/blog/[slug]/page.tsx
import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

// Sample data (in reality, this would come from MongoDB based on the slug)
const getBlogPost = async (slug: string) => {
  return {
    title: "Getting Started with Next.js",
    date: "March 28, 2025",
    readTime: "5 min read",
    content: `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <h2>Key Features</h2>
      <ul>
        <li>Server-side rendering</li>
        <li>Static site generation</li>
        <li>API routes</li>
      </ul>
      <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    `
  }
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  // In a real app, fetch from MongoDB here
  // const db = await connectToDatabase()
  // const blogPost = await db.collection('posts').findOne({ slug: params.slug })
  const blogPost = await getBlogPost(params.slug)

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-200">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur supports-[backdrop-filter]:bg-background-light/60 dark:supports-[backdrop-filter]:bg-background-dark/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/blog">
            <Button variant="ghost" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
              ← Back to Blog
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-primary-700 dark:text-primary-300 mb-4">{blogPost.title}</h1>
        <div className="flex gap-4 text-muted-light dark:text-muted-dark mb-8">
          <span>{blogPost.date}</span>
          <span>{blogPost.readTime}</span>
        </div>
        <div 
          className="prose prose-headings:text-text-light dark:prose-headings:text-text-dark prose-p:text-text-light dark:prose-p:text-text-dark prose-li:text-text-light dark:prose-li:text-text-dark max-w-none"
          dangerouslySetInnerHTML={{ __html: blogPost.content }}
        />
      </article>
    </div>
  )
}