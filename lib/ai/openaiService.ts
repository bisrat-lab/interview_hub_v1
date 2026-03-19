import OpenAI from "openai";

// Initialize OpenAI client
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error(
    "⚠️  WARNING: OPENAI_API_KEY is not set. AI Job Prep feature will not work."
  );
}

export const openai = new OpenAI({
  apiKey: apiKey || "",
});

// Cost-efficient model for JSON generation and structured output
const DEFAULT_MODEL = "gpt-4o-mini";

/**
 * Generate text content with OpenAI
 * @param prompt - The prompt to send to OpenAI
 * @param model - Optional model override (default: gpt-4o-mini)
 * @returns Generated text
 */
export const generateContent = async (
  prompt: string,
  model: string = DEFAULT_MODEL
): Promise<string> => {
  try {
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    const text = completion.choices[0]?.message?.content || "";

    if (!text) {
      throw new Error("OpenAI returned empty response");
    }

    return text;
  } catch (error: any) {
    console.error("OpenAI Error:", error);

    if (error.status === 401) {
      throw new Error("Invalid OpenAI API key. Please check your OPENAI_API_KEY environment variable.");
    }

    if (error.status === 429) {
      throw new Error("OpenAI rate limit exceeded. Please try again later.");
    }

    throw new Error(`Failed to generate content with OpenAI: ${error.message}`);
  }
};

/**
 * Safely parse JSON with fallback cleaning
 * @param text - Text that should contain JSON
 * @returns Parsed JSON object
 */
export const safeJSONParse = <T>(text: string): T => {
  // Try direct parse first
  try {
    return JSON.parse(text) as T;
  } catch {
    // Clean up common issues
    let cleaned = text.trim();

    // Remove markdown code blocks
    cleaned = cleaned.replace(/```json\s*/g, "").replace(/```\s*/g, "");

    // Find JSON object boundaries more efficiently
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');

    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      cleaned = cleaned.substring(firstBrace, lastBrace + 1);
    }

    // Try parsing cleaned version
    try {
      return JSON.parse(cleaned) as T;
    } catch (parseError) {
      console.error("Failed to parse JSON:", text.substring(0, 500));
      throw new SyntaxError("Failed to parse AI response as JSON. Please try again.");
    }
  }
};

/**
 * Generate structured JSON content with OpenAI using JSON mode
 * @param prompt - The prompt to send to OpenAI
 * @param model - Optional model override (default: gpt-4o-mini)
 * @returns Parsed JSON object
 */
export const generateStructuredContent = async <T>(
  prompt: string,
  model: string = DEFAULT_MODEL
): Promise<T> => {
  try {
    // Add explicit JSON instruction to prompt
    const structuredPrompt = `${prompt}\n\nIMPORTANT: You must respond with ONLY valid JSON. No markdown, no code blocks, no explanations. Just pure JSON that can be parsed directly.`;

    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that always responds with valid JSON only. Never include markdown, explanations, or any text outside the JSON object.",
        },
        {
          role: "user",
          content: structuredPrompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
      response_format: { type: "json_object" }, // Force JSON mode
    });

    const text = completion.choices[0]?.message?.content || "";

    if (!text) {
      throw new Error("OpenAI returned empty response");
    }

    // Parse the JSON response
    const parsedData = safeJSONParse<T>(text);
    return parsedData;
  } catch (error: any) {
    console.error("OpenAI Structured Content Error:", error);

    if (error instanceof SyntaxError) {
      throw new Error("Failed to parse AI response as JSON. Please try again.");
    }

    if (error.status === 401) {
      throw new Error("Invalid OpenAI API key. Please check your OPENAI_API_KEY environment variable.");
    }

    if (error.status === 429) {
      throw new Error("OpenAI rate limit exceeded. Please try again later.");
    }

    throw new Error(`Failed to generate structured content with OpenAI: ${error.message}`);
  }
};

/**
 * Generate content with retry logic
 * @param prompt - The prompt to send to OpenAI
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @param model - Optional model override
 * @returns Generated text
 */
export const generateContentWithRetry = async (
  prompt: string,
  maxRetries: number = 3,
  model: string = DEFAULT_MODEL
): Promise<string> => {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await generateContent(prompt, model);
    } catch (error: any) {
      lastError = error;
      console.error(`Attempt ${attempt} failed:`, error.message);

      // Don't retry on auth errors
      if (error.status === 401) {
        throw error;
      }

      if (attempt < maxRetries) {
        // Exponential backoff: 2^attempt seconds
        const delay = Math.pow(2, attempt) * 1000;
        console.log(`Retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError || new Error("Failed after maximum retries");
};

/**
 * Generate structured content with retry logic
 * @param prompt - The prompt to send to OpenAI
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @param model - Optional model override
 * @returns Parsed JSON object
 */
export const generateStructuredContentWithRetry = async <T>(
  prompt: string,
  maxRetries: number = 3,
  model: string = DEFAULT_MODEL
): Promise<T> => {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await generateStructuredContent<T>(prompt, model);
    } catch (error: any) {
      lastError = error;
      console.error(`Attempt ${attempt} failed:`, error.message);

      // Don't retry on auth or parse errors
      if (error.status === 401 || error instanceof SyntaxError) {
        throw error;
      }

      if (attempt < maxRetries) {
        // Exponential backoff: 2^attempt seconds
        const delay = Math.pow(2, attempt) * 1000;
        console.log(`Retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError || new Error("Failed after maximum retries");
};

/**
 * Deep clone and sanitize data to prevent circular references
 * @param data - Data to sanitize
 * @returns Clean, serializable data
 */
export const sanitizeForSerialization = <T>(data: T): T => {
  // Use JSON parse/stringify to remove circular references and clean the data
  return JSON.parse(JSON.stringify(data));
};

/**
 * Test OpenAI connection
 * @returns True if connection successful
 */
export const testOpenAIConnection = async (): Promise<boolean> => {
  try {
    await generateContent("Say 'Hello' in one word.");
    console.log("✅ OpenAI connection successful");
    return true;
  } catch (error: any) {
    console.error("❌ OpenAI connection failed:", error.message);
    return false;
  }
};
