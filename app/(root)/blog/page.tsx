
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'

// Sample data (in reality, this would come from MongoDB)
const blogPosts = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    excerpt: "Learn the fundamentals of Next.js and build your first application",
    date: "March 28, 2025",
    readTime: "5 min read",
    slug: "getting-started-nextjs"
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    excerpt: "A deep dive into creating responsive designs with Tailwind",
    date: "March 25, 2025",
    readTime: "7 min read",
    slug: "mastering-tailwind-css"
  },
]

export default async function BlogPage() {
  // You could fetch from MongoDB here using a server-side query
  // const blogPosts = await fetchBlogPostsFromMongoDB();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-200">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur supports-[backdrop-filter]:bg-background-light/60 dark:supports-[backdrop-filter]:bg-background-dark/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-400">Blog</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.id}>
              <Card className="h-full bg-background-light dark:bg-background-dark border-primary-200 dark:border-primary-800 hover:shadow-lg hover:shadow-primary-200/50 dark:hover:shadow-primary-900/50 transition-shadow duration-200 cursor-pointer">
                <CardHeader>
                  <CardTitle className="line-clamp-2 text-text-light dark:text-text-dark text-primary-700 dark:text-primary-300">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-light dark:text-muted-dark line-clamp-3 mb-4">{post.excerpt}</p>
                  <div className="flex justify-between text-sm text-muted-light dark:text-muted-dark">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}