import { Schema, Document, models, model } from "mongoose";

export interface IBlog extends Document {
  title: string;
  category: string;
  image?: string; // Optional, as it might not always be provided
  content: string;
  slug: string;
  date: string;
  readTime: string;
  createdAt: Date;
  createdBy: Schema.Types.ObjectId;
}

const BlogSchema = new Schema<IBlog>({
  title: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: false },
  content: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  date: { type: String, required: true },
  readTime: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});
const Blog = models?.Blog || model<IBlog>("Blog", BlogSchema);
export default Blog;