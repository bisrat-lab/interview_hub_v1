import { generateStructuredContentWithRetry } from "./openaiService";

// Interface for parsed resume data
export interface ParsedResumeData {
  skills: string[];
  technologies: string[];
  projects: Array<{
    name: string;
    description: string;
    technologies: string[];
  }>;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    responsibilities: string[];
  }>;
  yearsOfExperience?: number;
  education?: Array<{
    degree: string;
    institution: string;
    year?: string;
  }>;
}

/**
 * Parse resume text and extract structured information using AI
 * @param resumeText - The resume text pasted by the user
 * @returns Parsed resume data with skills, technologies, projects, and experience
 */
export async function parseResume(resumeText: string): Promise<ParsedResumeData> {
  if (!resumeText || resumeText.trim().length < 50) {
    // Return empty data if resume is too short
    return {
      skills: [],
      technologies: [],
      projects: [],
      experience: [],
    };
  }

  const prompt = `You are an expert resume parser. Analyze the following resume text and extract structured information.

RESUME TEXT:
${resumeText}

Extract and return the following information in JSON format:

{
  "skills": [array of technical and soft skills],
  "technologies": [array of programming languages, frameworks, tools, databases],
  "projects": [
    {
      "name": "project name",
      "description": "brief description",
      "technologies": [array of technologies used]
    }
  ],
  "experience": [
    {
      "title": "job title",
      "company": "company name",
      "duration": "duration or years",
      "responsibilities": [array of key responsibilities]
    }
  ],
  "yearsOfExperience": total years of professional experience (number),
  "education": [
    {
      "degree": "degree name",
      "institution": "school/university name",
      "year": "graduation year or period"
    }
  ]
}

IMPORTANT RULES:
1. Extract only what is explicitly mentioned in the resume
2. If a field is not found, use empty array [] or omit it
3. Be comprehensive but accurate
4. Deduplicate skills and technologies
5. Return ONLY valid JSON, no markdown or explanations`;

  try {
    const parsedData = await generateStructuredContentWithRetry<ParsedResumeData>(prompt);

    // Validate and clean data
    return {
      skills: Array.isArray(parsedData.skills) ? parsedData.skills : [],
      technologies: Array.isArray(parsedData.technologies) ? parsedData.technologies : [],
      projects: Array.isArray(parsedData.projects) ? parsedData.projects : [],
      experience: Array.isArray(parsedData.experience) ? parsedData.experience : [],
      yearsOfExperience: parsedData.yearsOfExperience,
      education: Array.isArray(parsedData.education) ? parsedData.education : [],
    };
  } catch (error) {
    console.error("Error parsing resume:", error);
    throw new Error("Failed to parse resume. Please ensure your resume text is properly formatted.");
  }
}

/**
 * Extract key skills from resume for quick comparison
 * @param resumeText - The resume text
 * @returns Array of key skills
 */
export async function extractKeySkills(resumeText: string): Promise<string[]> {
  try {
    const parsedData = await parseResume(resumeText);
    // Combine skills and technologies
    const allSkills = [...parsedData.skills, ...parsedData.technologies];
    // Remove duplicates and return
    return [...new Set(allSkills)];
  } catch (error) {
    console.error("Error extracting skills:", error);
    return [];
  }
}
