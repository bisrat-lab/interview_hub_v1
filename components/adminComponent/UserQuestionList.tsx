"use client";

import React, { useState } from "react";
import { Post } from "@/types";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2, CheckCircle, XCircle, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { deleteUserPost, updateStatus } from "@/lib/admin/actions/userPost";

interface UserListProps {
  posts: Post[];
}

const UserQuestionList = ({ posts }: UserListProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Pending" | "Approved" | "Rejected"
  >("All");

  // Filter posts based on search query and status
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.question
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || post.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

 // Handle status update
 const handleStatusUpdate = async (id: string, newStatus: "Pending" | "Approved" | "Rejected") => {
    const result = await updateStatus(id, newStatus);

    if (result.success) {
      toast({
        title: "Success",
        description: result.message,
      });
    } else {
      toast({
        title: "Error",
        description: result.message,
        variant: "destructive",
      });
    }
  };

  // Handle delete
  const handleDelete = async (id: string) => {
    const result = await deleteUserPost(id);

    if (result.success) {
      toast({
        title: "Success",
        description: result.message,
      });
    } else {
      toast({
        title: "Error",
        description: result.message,
        variant: "destructive",
      });
    }
  };


  return (
    <div className="container mx-auto p-6 ">
      {/* Search and Filter Section */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <Input
          placeholder="Search questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-1/2"
        />
        <Select
          onValueChange={(value) =>
            setStatusFilter(
              value as "All" | "Pending" | "Approved" | "Rejected"
            )
          }
        >
          <SelectTrigger className="w-full md:w-1/2">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Approved">Approved</SelectItem>
            <SelectItem value="Rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {filteredPosts.map((post) => (
          <div
            key={post._id}
            className="border p-6 rounded-lg bg-white dark:bg-slate-900 shadow-lg hover:shadow-xl transition-shadow duration-300 "
          >
            <div className=" flex flex-col justify-between h-full">
              <div>
                {/* Question */}
                <h2 className="text-xl font-semibold mb-2">{post.question}</h2>

                {/* Answer (if available) */}
                {post.answer && (
                  <p className="text-muted-foreground mb-4">{post.answer}</p>
                )}

                {/* Metadata */}
                <div className="space-y-2">
                  {/* Category */}
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Category:</span>{" "}
                    {post.category}
                  </p>

                  {/* Company */}
                  {post.company && (
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Company:</span>{" "}
                      {post.company}
                    </p>
                  )}
                </div>
              </div>

              <div className=" flex items-center justify-between">
                {/* Status Badge */}
                <div className="flex items-center gap-2">
                  <span className="font-medium">Status:</span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      post.status === "Approved"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                        : post.status === "Rejected"
                        ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100"
                        : post.status === "Pending"
                        ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center  gap-2 ">
                  {/* Delete Button */}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(post._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>

                  {/* Status Update Dropdown */}
                  <Select
                    onValueChange={(value) =>
                      handleStatusUpdate(
                        post._id,
                        value as "Pending" | "Approved" | "Rejected"
                      )
                    }
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue
                        placeholder={<MoreVertical className="w-4 h-4" />}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Approved">Approve</SelectItem>
                      <SelectItem value="Rejected">Reject</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserQuestionList;
