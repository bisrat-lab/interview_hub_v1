import { Button } from '@/components/ui/button';
import { ChevronLeft, Upload, Download } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import QuestionForm from '@/components/adminComponent/Forms/QuestionForm';
import { getCurrentUserRole } from '@/lib/clerk/getCurentRole';

const page = async() => {
  const {userMongoId}  = await getCurrentUserRole();

  return (
    <div className="p-6 ">
      {/* Back Button */}
      <Button asChild className="mb-10" variant="outline">
        <Link href="/admin/interview">
          <ChevronLeft className="mr-2" /> Go Back
        </Link>
      </Button>

      {/* Form Section */}
      <section className="w-full max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold mb-6 text-center">Create New Interview Question</h1>

        {/* Individual Question Form */}
        <div className=' border p-7 rounded-lg bg-white dark:bg-slate-900'>
        <QuestionForm userId={userMongoId} />

        </div>

        {/* Bulk Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle>Bulk Upload Questions</CardTitle>
            <CardDescription>
              Upload a CSV or JSON file to add multiple questions at once.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* File Input */}
              <div className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6">
                <label className="cursor-pointer">
                  <Upload className="w-6 h-6 mb-2 mx-auto text-gray-500" />
                  <p className="text-sm text-gray-600">
                    Drag and drop a file or <span className="text-blue-600">browse</span>
                  </p>
                  <Input type="file" className="hidden" accept=".csv,.json" />
                </label>
              </div>

              {/* Template Download */}
              <div className="text-center">
                <Button variant="link" className="text-sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download CSV Template
                </Button>
              </div>

              {/* Upload Button */}
              <Button className="w-full" disabled>
                Upload File
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default page;