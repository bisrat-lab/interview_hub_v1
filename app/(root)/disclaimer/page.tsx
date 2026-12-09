import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import React from 'react';

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Read the DevVlt disclaimer covering the accuracy and intended use of our interview questions, coding challenges, and AI-generated content.",
  keywords: "DevVlt Disclaimer, interview prep privacy, developer data policy",
  openGraph: {
    title: "DevVlt Disclaimer",
    description: "How to use DevVlt interview prep content and its limitations.",
    url: "https://www.devvlt.com/disclaimer",
    type: "website",
    siteName: "DevVlt",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
  },
  alternates: { canonical: "https://www.devvlt.com/disclaimer" },
  robots: "index, follow",
};

const DisclaimerPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Disclaimer
        </h1>
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 sm:p-8 space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              1. General Information
            </h2>
            <p className="mt-2">
              Devvlt provides role-specific interview questions, Language-Specific Interview Questions, and coding challenges. Some content is professional advice, but not all—use it to prepare at your own discretion.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              2. Content Sources
            </h2>
            <p className="mt-2">
              Some interview questions and answers are AI-generated, while others are real-world examples collected from various professional users and other sources. We aim for accuracy but can’t guarantee every detail reflects current industry standards.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              3. No Warranties
            </h2>
            <p className="mt-2">
              Our content is provided “as is.” We don’t warrant its completeness, accuracy, or applicability to your specific situation. Your use of our resources doesn’t guarantee interview success.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              4. Liability
            </h2>
            <p className="mt-2">
             DevVlt isn’t liable for any damages or losses from using our site, whether from AI-generated or real interview content. Proceed with your own judgment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              5. Contact Us
            </h2>
            <p className="mt-2">
              Questions? Reach us at{' '}
              <a href="mailto:support@devvlt.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                support@devvlt.com
              </a>{' '}
              or{' '}
              <a href="https://t.me/devvlt" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                @devvlt on Telegram
              </a>.
            </p>
          </section>
        </div>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          Last Updated: March 19, 2025
        </p>
      </div>
    </div>
  );
};

export default DisclaimerPage;



// import React, { useState, useEffect } from 'react';
// import { Phone, CheckCircle, ArrowRight, User, Shield, Star, Award } from 'lucide-react';

// const App = () => {
//   const [firstName, setFirstName] = useState('');
//   const [scriptsLoaded, setScriptsLoaded] = useState(false);
  
//   // Get UTM parameters from URL
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const fname = urlParams.get('first_name') || urlParams.get('firstName') || '';
//     setFirstName(fname);
//   }, []);

//   // LeadCapture.io form integration
//   useEffect(() => {
//     // Set form token first
//     window.form_token = "GLFT-FCDC0VJP2Q8EYX4V76XVYKANIYI";

//     // LeadForms Pixel Script
//     const pixelScript = document.createElement('script');
//     pixelScript.src = 'https://api.useleadbot.com/lead-bots/get-pixel-script.js';
//     pixelScript.async = true;
    
//     pixelScript.onload = () => {
//       console.log('LeadForms script loaded successfully');
//       setScriptsLoaded(true);
      
//       // Give it a moment to initialize
//       setTimeout(() => {
//         console.log('LeadForms should be ready');
//       }, 1000);
//     };
    
//     pixelScript.onerror = () => {
//       console.error('Failed to load LeadForms script');
//     };

//     document.head.appendChild(pixelScript);

//     return () => {
//       if (document.head.contains(pixelScript)) {
//         document.head.removeChild(pixelScript);
//       }
//     };
//   }, []);

//   const handleSeeInfoClick = () => {
//     console.log('See Your Info clicked');
//     // You can add custom logic here
//   };

//   // Manual form trigger function
//   const triggerLeadForm = () => {
//     console.log('Attempting to trigger form...');
//     console.log('Scripts loaded:', scriptsLoaded);
//     console.log('Window form_token:', window.form_token);
    
//     // Try to trigger the form manually if the class method doesn't work
//     if (window.LeadForms && window.LeadForms.show) {
//       window.LeadForms.show();
//     } else if (window.leadForms && window.leadForms.show) {
//       window.leadForms.show();
//     } else {
//       console.log('LeadForms API not available yet');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header */}
//       <header className="bg-white shadow-sm">
//         <div className="max-w-4xl mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             {/* Logo */}
//             <div className="flex items-center">
//               <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
//                 <Shield className="h-6 w-6 text-white" />
//               </div>
//               <span className="text-2xl font-bold text-gray-900">VivaPolicy</span>
//             </div>
            
//             {/* Phone Number */}
//             <a 
//               href="tel:+18555551234" 
//               className="flex items-center text-blue-600 hover:text-blue-700 font-semibold"
//             >
//               <Phone className="h-5 w-5 mr-2" />
//               Free Call
//             </a>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-5xl mx-auto px-4 py-8">
//         {/* Welcome Message */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
//             {firstName ? `Welcome Back, ${firstName}!` : 'Welcome Back!'}
//           </h1>
//           <p className="text-lg text-gray-600 mb-6">
//             We've found great insurance options for you
//           </p>
//         </div>

//         {/* Main Content Grid */}
//         <div className="grid md:grid-cols-1 gap-8 mb-12">
//           {/* Left Column - Form Embed Area */}
//           <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">
//               Complete Your Application
//             </h2>
            
//             {/* LeadCapture.io Form Embed */}
//             <div id="leadforms-embd-form"></div>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3 mt-6">
//               {/* <button
//                 className="leadforms-trigger-el flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center"
//               >
//                 Continue
//                 <ArrowRight className="h-5 w-5 ml-2" />
//               </button> */}
              
//               {/* <button
//                 onClick={handleSeeInfoClick}
//                 className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors font-semibold flex items-center justify-center"
//               >
//                 <User className="h-5 w-5 mr-2" />
//                 See Your Info
//               </button> */}
//             </div>
//           </div>

//           {/* Right Column - Benefits */}
//           <div className="space-y-6">
//             <div className="bg-green-50 border border-green-200 rounded-lg p-6">
//               <div className="flex items-center mb-3">
//                 <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
//                 <h3 className="font-semibold text-green-800">You're Pre-Approved!</h3>
//               </div>
//               <p className="text-green-700">
//                 Based on your information, you qualify for our best rates.
//               </p>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center text-gray-700">
//                 <Star className="h-5 w-5 text-yellow-500 mr-3" />
//                 <span>Save up to 40% on your premium</span>
//               </div>
//               <div className="flex items-center text-gray-700">
//                 <Award className="h-5 w-5 text-blue-500 mr-3" />
//                 <span>A+ rated insurance providers</span>
//               </div>
//               <div className="flex items-center text-gray-700">
//                 <Shield className="h-5 w-5 text-green-500 mr-3" />
//                 <span>Instant coverage available</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Insurance Carrier Logos */}
//         <div className="bg-gray-50 rounded-lg p-6 mb-8">
//           <h3 className="text-center text-lg font-semibold text-gray-900 mb-6">
//             Compare Quotes from Top-Rated Insurers
//           </h3>
          
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
//             {/* Placeholder logos - replace with actual carrier logos */}
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-blue-800 text-lg">Allstate</span>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-green-700 text-lg">Farmers</span>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-red-600 text-lg">Liberty</span>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-red-700 text-lg">Travelers</span>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-blue-900 text-lg">Nationwide</span>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-red-500 text-lg">State Farm</span>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-purple-700 text-lg">Progressive</span>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-white rounded-lg p-4 shadow-sm border h-20 flex items-center justify-center">
//                 <span className="font-bold text-blue-600 text-lg">GEICO</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Additional Form Triggers */}
//         <div className="text-center mb-8">
//           <p className="text-gray-600 mb-4">Ready to get started?</p>
//           <button className="leadforms-trigger-el bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition-colors font-semibold mr-4">
//             Get My Quote Now
//           </button>
//           <button className="leadforms-trigger-el border border-blue-600 text-blue-600 py-2 px-6 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
//             Start Application
//           </button>
//         </div>
//         <div className="text-center mb-8">
//           <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
//             <div className="flex items-center">
//               <Star className="h-4 w-4 text-yellow-500 mr-1" />
//               <span>4.9/5 Customer Rating</span>
//             </div>
//             <div className="flex items-center">
//               <Shield className="h-4 w-4 text-green-500 mr-1" />
//               <span>SSL Secured</span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="h-4 w-4 text-blue-500 mr-1" />
//               <span>Over 2M Customers Served</span>
//             </div>
//           </div>
//         </div>

//         {/* Call to Action */}
//         <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
//           <h3 className="text-xl font-bold text-blue-900 mb-2">
//             Questions? We're Here to Help!
//           </h3>
//           <p className="text-blue-700 mb-4">
//             Speak with a licensed insurance agent today
//           </p>
//           <a 
//             href="tel:+18555551234"
//             className="leadforms-trigger-el inline-flex items-center bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
//           >
//             <Phone className="h-5 w-5 mr-2" />
//             📞 Call (855) 555-1234
//           </a>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="bg-gray-100 py-8 mt-12">
//         <div className="max-w-4xl mx-auto px-4 text-center">
//           <div className="flex items-center justify-center mb-4">
//             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-2">
//               <Shield className="h-5 w-5 text-white" />
//             </div>
//             <span className="text-xl font-bold text-gray-900">VivaPolicy</span>
//           </div>
          
//           <p className="text-sm text-gray-600 mb-4">
//             Licensed insurance agents • All 50 states • Free quotes
//           </p>
          
//           <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
//             <a href="#" className="hover:text-gray-700">Privacy Policy</a>
//             <span>•</span>
//             <a href="#" className="hover:text-gray-700">Terms of Service</a>
//             <span>•</span>
//             <a href="#" className="hover:text-gray-700">Contact Us</a>
//             <span>•</span>
//             <span>License #12345</span>
//           </div>
//         </div>
//       </footer>

//       {/* UTM Parameter Script */}
//       <script
//         dangerouslySetInnerHTML={{
//           __html: `
//             // Capture UTM parameters for LeadCapture.io
//             (function() {
//               const urlParams = new URLSearchParams(window.location.search);
//               const utmFields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
              
//               utmFields.forEach(field => {
//                 const value = urlParams.get(field);
//                 const input = document.getElementById(field);
//                 if (value && input) {
//                   input.value = value;
//                 }
//               });
//             })();
//           `
//         }}
//       />
//     </div>
//   );
// };

// export default App