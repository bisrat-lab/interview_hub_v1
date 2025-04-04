
"use client";
import { z } from "zod";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";
// import { createBlog } from "@/lib/admin/actions/blog";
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

const CreateBlogPage = () => {
  const [value, setValue] = useState("");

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
    console.log(values ,value )
    try {
      await createBlog({
        ...values,
        content: value, // Add the ReactQuill content to the submission
      });
      form.reset(); // Reset form after successful submission
      setValue(""); // Clear the editor
    } catch (error) {
      console.error("Failed to create blog:", error);
    }
  };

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
                        value={undefined} // Reset value for file input (controlled by onChange)
                        onChange={(e) => field.onChange(e.target.files?.[0])}
                        className="border-primary-200 dark:border-primary-800 focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark rounded-md file:text-primary-600 dark:file:text-primary-400 file:bg-primary-50 dark:file:bg-primary-900 file:border-0"
                      />
                    </FormControl>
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