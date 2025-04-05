// components/RelatedTopics.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IBlog } from '@/lib/models/blog.model';


interface RelatedTopicsProps {
  currentSlug: string;
  posts: IBlog[];
}

export function RelatedTopics({ currentSlug, posts }: RelatedTopicsProps) {
  // Filter out the current post and limit to 3 related posts
  const relatedPosts = posts
    .filter((post) => post.slug !== currentSlug)
    .slice(0, 3);

  return (
    <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl border border-primary-200/30 dark:border-primary-800/30 shadow-md shadow-primary-200/20 dark:shadow-primary-900/20">
      <h3 className="text-lg font-semibold text-primary-700 dark:text-primary-300 mb-4">
        Related Topics
      </h3>
      {relatedPosts.length === 0 ? (
        <p className="text-sm text-muted-light dark:text-muted-dark">
          No related posts found.
        </p>
      ) : (
        <ul className="space-y-6">   
          {relatedPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group flex items-center gap-4">
                {post.image && (
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                      sizes="64px"
                    />
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-medium text-primary-700 dark:text-primary-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                    {post.date}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}