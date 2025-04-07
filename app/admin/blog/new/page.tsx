
"use client";
import { z } from "zod";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";
// import { createBlog } from "@/lib/admin/actions/blog";
import {getStorage, getDownloadURL, ref, uploadBytesResumable} from 'firebase/storage'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { blogSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { createBlog } from "@/lib/admin/actions/blog";
import { app } from "@/firebase";

const CreateBlogPage = () => {
  const [value, setValue] = useState("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null); // Track upload progress
  const [isUploading, setIsUploading] = useState(false); // Disable button during upload

  // Initialize the form
  const form = useForm<z.infer<typeof blogSchema>>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      category: "",
      image: "",
    },
  });
  const onSubmit = async (values: z.infer<typeof blogSchema>) => {
    try {
      setIsUploading(true);
      let imageUrl = "";

      // Handle image upload if a file is provided
      if (values.image instanceof File) {
        const storage = getStorage(app);
        const fileName = `${new Date().getTime()}-${values.image.name}`; // Unique file name
        const storageRef = ref(storage, `blog-images/${fileName}`);
        const uploadTask = uploadBytesResumable(storageRef, values.image);

        // Wait for the upload to complete
        imageUrl = await new Promise((resolve, reject) => {
          uploadTask.on(
            'state_changed',
            (snapshot) => {
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              setUploadProgress(progress);
            },
            (error) => {
              console.error("Upload failed:", error);
              reject(error);
            },
            async () => {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              resolve(downloadURL);
            }
          );
        });
      }

      // Create the blog with the image URL
      const result = await createBlog({
        ...values,
        content: value,
        image: imageUrl || undefined, // Use the uploaded URL or undefined if no image
      });

      if (result.success) {
        form.reset();
        setValue("");
        setUploadProgress(null);
        console.log('Blog created successfully');
      } else {
        console.error('Failed to create blog:', result.error);
      }
    } catch (error) {
      console.error("Failed to create blog:", error);
    } finally {
      setIsUploading(false);
    }
  };

  // Custom toolbar configuration for React Quill
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }], // Headers
      ["bold", "italic", "underline", "strike"], // Text formatting
      [{ list: "ordered" }, { list: "bullet" }], // Lists
      ["link", "image"], // Link and image
      [{ color: [] }, { background: [] }], // Text and background color
      ["clean"], // Remove formatting
    ],
  };

  // Formats supported by the toolbar
  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list", // Use "list" instead of "bullet" and "ordered"
    "link",
    "image",
    "color",
    "background",
  ];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-primary-700 dark:text-primary-300 mb-8">
          Create New Blog Post
        </h1>
        <div className="bg-background-light dark:bg-background-dark border border-primary-200 dark:border-primary-800 rounded-lg shadow-lg shadow-primary-200/20 dark:shadow-primary-900/20 p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Title Field */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-text-light dark:text-text-dark font-medium">
                      Title
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter the title of the blog"
                        {...field}
                        className="border-primary-200 dark:border-primary-800 focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark placeholder-muted-light dark:placeholder-muted-dark rounded-md"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              {/* Category Field */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-text-light dark:text-text-dark font-medium">
                      Category
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter the category"
                        {...field}
                        className="border-primary-200 dark:border-primary-800 focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark placeholder-muted-light dark:placeholder-muted-dark rounded-md"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

             {/* Image Field */}
             <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-text-light dark:text-text-dark font-medium">
                      Featured Image
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        {...field}
                        value={undefined}
                        onChange={(e) => field.onChange(e.target.files?.[0])}
                        className="border-primary-200 dark:border-primary-800 focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark rounded-md file:text-primary-600 dark:file:text-primary-400 file:bg-primary-50 dark:file:bg-primary-900 file:border-0"
                      />
                    </FormControl>
                    {uploadProgress !== null && (
                      <div className="mt-2">
                        <div className="w-full bg-primary-200 dark:bg-primary-800 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-200"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                        <p className="text-sm text-muted-light dark:text-muted-dark mt-1">
                          Upload Progress: {Math.round(uploadProgress)}%
                        </p>
                      </div>
                    )}
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              {/* Content Editor */}
              <div>
                <label className="block text-text-light dark:text-text-dark font-medium mb-2">
                  Content
                </label>
                <ReactQuill
                  theme="snow"
                  value={value}
                  onChange={setValue}
                  placeholder="Write your blog content here..."
                  modules={modules} // Add custom toolbar modules
                  formats={formats} // Add supported formats
                  className="bg-background-light dark:bg-background-dark border border-primary-200 dark:border-primary-800 rounded-md text-text-light dark:text-text-dark [&_.ql-toolbar]:bg-background-light dark:[&_.ql-toolbar]:bg-background-dark [&_.ql-container]:border-0 [&_.ql-editor]:min-h-[200px] [&_.ql-editor]:text-text-light dark:[&_.ql-editor]:text-text-dark"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full  hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white font-medium rounded-md py-2 transition-colors duration-200"
              >
                Publish Blog
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default CreateBlogPage;