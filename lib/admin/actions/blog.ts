// lib/admin/actions/blog.ts
'use server';

import { getCurrentUserRole } from '@/lib/clerk/getCurentRole';
import Blog, { IBlog } from '@/lib/models/blog.model';
 // Your MongoDB connection utility (update to use Mongoose if needed)

import { connectToDatabase } from '@/lib/mongoDb/mongoose';

export async function createBlog(data: Partial<IBlog>) {
  try {
    const { userId } = await getCurrentUserRole()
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
      createdBy: userId,
    });

    await newBlog.save();
    return { success: true };
  } catch (error) {
    console.error('Error creating blog:', error);
    return { success: false, error: error };
  }
}