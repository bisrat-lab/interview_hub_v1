// lib/admin/actions/blog.ts
'use server';

import { FORBIDDEN_RESULT, getAuthorizedAdmin } from '@/lib/auth/guards';
import Blog, { IBlog } from '@/lib/models/blog.model';
 // Your MongoDB connection utility (update to use Mongoose if needed)

import { connectToDatabase } from '@/lib/mongoDb/mongoose';

// Fetch all blog posts
export async function fetchAllBlogPosts(): Promise<IBlog[]> {
  try {
    await connectToDatabase();
    const blogPosts = await Blog.find()
      .select('title category image content slug date readTime createdBy')
      .lean()
      .exec();

    // Cast through unknown to IBlog[]
    return blogPosts as unknown as IBlog[];
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

// Fetch a single blog post by slug
export async function fetchBlogPostBySlug(slug: string): Promise<IBlog | null> {
  try {
    await connectToDatabase();
    const blogPost = await Blog.findOne({ slug })
      .lean()
      .exec();
    return blogPost as unknown as IBlog;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}

export async function createBlog(data: Partial<IBlog>) {
  // Admin only: identity and role come from the verified session.
  const admin = await getAuthorizedAdmin();
  if (!admin) return { success: false, error: FORBIDDEN_RESULT.message };

  if (
    typeof data?.title !== 'string' ||
    data.title.trim().length === 0 ||
    typeof data.content !== 'string' ||
    data.content.trim().length === 0 ||
    (data.category !== undefined && typeof data.category !== 'string') ||
    (data.image !== undefined && typeof data.image !== 'string')
  ) {
    return { success: false, error: 'Title and content are required.' };
  }

  try {
    const userMongoId = admin.userMongoId;
    await connectToDatabase(); // Ensure connection (adjust if you're using Mongoose globally)

    const slug = data.title!
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');

    const newBlog = new Blog({
      title: data.title,
      category: data.category,
      image: data.image, // Handle file upload logic separately if needed (e.g., upload to a CDN)
      content: data.content,
      slug,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      readTime: `${Math.ceil(data.content!.split(' ').length / 200)} min read`,
      createdBy: userMongoId,
    });

    await newBlog.save();
    return { success: true };
  } catch (error) {
    console.error('Error creating blog:', error);
    return { success: false, error: 'Failed to create blog post.' };
  }
}