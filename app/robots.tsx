import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*", 
        allow: [
          "/",                  
          "/contact",          
          "/terms-and-conditions", 
          "/privacy-policy",   
        ],
        disallow: [
          "/interview/*",           
          "/code-challenge",        
          "/hub",                   
          "/interview/by-profession/*", 
          "/interview/language-specific/*", 
          "/admin/*",              
          "/sign-in/*",            
          "/sign-up/*",             
        ],
      },
    ],
    sitemap: "https://devvlt.com/sitemap.xml", 
  };
}