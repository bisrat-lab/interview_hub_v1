'use client';
import { Mail, Send } from 'lucide-react';
import React from 'react';


const ContactPage = () => {
  return (
    <div className=" bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Get in Touch
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-300 mb-4">
            Have questions? Reach out to us!
          </p>
        </div>

        {/* Contact Card */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 sm:p-8 transition-colors duration-200">
          <div className="space-y-6">
            {/* Email Section */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Mail className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Drop Us an Email
                </h3>
                <p className="mt-1 text-gray-600 dark:text-gray-300">
                Feel free to shoot us a message anytime!
                </p>
                <a
                  href="mailto:support@interviewprep.com"
                  className="mt-2 inline-block text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors duration-200"
                >
                  support@interviewprep.com
                </a>
              </div>
            </div>

            {/* Telegram Section */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Send className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Message on Telegram
                </h3>
                <p className="mt-1 text-gray-600 dark:text-gray-300">
                   Say hi on Telegram – we’re here for you!
                </p>
                <a
                  href="https://t.me/interviewprep"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors duration-200"
                >
                  @InterviewPrep
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          <p>We typically respond within 24-48 hours</p>
          <p>
            Your go-to resource for interview success - from coding challenges to real-world examples
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;