"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { questionSchema } from "@/lib/validations";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
// import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { createInterview } from "@/lib/admin/actions/interview";
import { toast } from "@/hooks/use-toast";
import { createProfessionInterview } from "@/lib/admin/actions/profession";
import { useState } from "react";

const QuestionForm = ({ userId }: { userId: any }) => {
  const [interviewType, setInterviewType] = useState<
    "profession" | "language" | ""
  >("");
  const router = useRouter();

  // Initialize the form
  const form = useForm<z.infer<typeof questionSchema>>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      question: "",
      answer: "",
      category: "",
      level: "",
      type: "",
      interview: "",
      codeExample: "",
    },
  });

  // Handle form submission
  // const onSubmit = async (values: z.infer<typeof questionSchema>) => {
  //   if(values.interview === 'language'){
  //     const result = await createInterview({
  //       ...values,
  //       createdBy: userId, // Pass the user ID from props
  //     });

  //     if (result.success) {
  //       toast({
  //         title: "Success",
  //         description: result.message,
  //       });

  //       // Redirect to the interview questions page
  //       router.push("/admin/interview");
  //     } else {
  //       toast({
  //         title: "Error",
  //         description: result.message,
  //         variant: "destructive",
  //       });
  //     }
  //   }else if(values.interview ==="profession" ) {
  //       const professionResult = await createProfessionInterview({
  //         ...values,
  //         createdBy: userId,
  //       })
  //       if (professionResult.success) {
  //         toast({
  //           title: "Success",
  //           description: professionResult.message,
  //         });

  //         // Redirect to the interview questions page
  //         router.push("/admin/interview");
  //       } else {
  //         toast({
  //           title: "Error",
  //           description: professionResult.message,
  //           variant: "destructive",
  //         });
  //       }
  //   }

  // };
  const onSubmit = async (values: z.infer<typeof questionSchema>) => {
    try {
      let result;

      // Check the selected interview type
      if (values.interview === "language") {
        // Create a document in the "createInterview" model for Language-Specific questions
        result = await createInterview({
          ...values,
          createdBy: userId, // Pass the user ID from props
        });
      } else if (values.interview === "profession") {
        // Create a document in the "createProfessionInterview" model for Role-Based questions
        result = await createProfessionInterview({
          ...values,
          createdBy: userId, // Pass the user ID from props
        });
      } else {
        // Handle invalid interview type (optional)
        toast({
          title: "Error",
          description: "Invalid interview type selected.",
          variant: "destructive",
        });
        return;
      }

      // Handle the result of the creation process
      if (result?.success) {
        toast({
          title: "Success",
          description: result.message,
        });

        // Redirect to the interview questions page
        router.push("/admin/interview");
      } else {
        toast({
          title: "Error",
          description:
            result?.message || "An error occurred while creating the question.",
          variant: "destructive",
        });
      }
    } catch (error) {
      // Handle unexpected errors
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Question Field */}
        <FormField
          control={form.control}
          name="question"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Question</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter the question"
                  {...field}
                  className="min-h-[100px]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Answer Field */}
        <FormField
          control={form.control}
          name="answer"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Answer</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter the answer"
                  {...field}
                  className="min-h-[100px]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="interview"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Interview Type</FormLabel>
              <FormControl>
                <Select
                  onValueChange={(value) => {
                    field.onChange(value); // Update the form value
                    setInterviewType(value as "profession" | "language"); // Update the state
                  }}
                  value={field.value}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select the type of Interview" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="profession">Role-Based</SelectItem>
                    <SelectItem value="language">Language-Specific</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Category Field (Conditional Rendering) */}
        {interviewType === "language" && (
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Language-Specific Category</FormLabel>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JavaScript">JavaScript</SelectItem>
                      <SelectItem value="HTML">HTML</SelectItem>
                      <SelectItem value="CSS">CSS</SelectItem>
                      <SelectItem value="Python">Python</SelectItem>
                      <SelectItem value="Java">Java</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {interviewType === "profession" && (
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role-Based Category</FormLabel>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a profession" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Frontend Developer">
                        Frontend Developer
                      </SelectItem>
                      <SelectItem value="Backend Developer">
                        Backend Developer
                      </SelectItem>
                      <SelectItem value="Full-Stack Developer">
                        Full-Stack Developer
                      </SelectItem>
                      <SelectItem value="DevOps Engineer">
                        DevOps Engineer
                      </SelectItem>
                      <SelectItem value="Data Scientist">
                        Data Scientist
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {/* <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="JavaScript">JavaScript</SelectItem>
                    <SelectItem value="React">React</SelectItem>
                    <SelectItem value="HTML">HTML</SelectItem>
                    <SelectItem value="CSS">CSS</SelectItem>
                    <SelectItem value="Node.js">Node.js</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}

        {/* Level Field */}
        <FormField
          control={form.control}
          name="level"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Level</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a difficulty level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Easy">Easy</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Type Field */}
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a question type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technical">Technical</SelectItem>
                    <SelectItem value="Behavioral">Behavioral</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* <FormField
          control={form.control}
          name="interview"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Interview</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select the type of Interview" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="profession">Role-Based </SelectItem>
                    <SelectItem value="language">Language-Specific</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}

        {/* Code Example Field */}
        <FormField
          control={form.control}
          name="codeExample"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Code Example (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter the code example"
                  {...field}
                  className="min-h-[100px] font-mono"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button type="submit" className="w-full">
          Create Question
        </Button>
      </form>
    </Form>
  );
};

export default QuestionForm;
