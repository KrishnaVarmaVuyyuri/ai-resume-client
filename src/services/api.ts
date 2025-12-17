import type { AnalyzeResponse } from "../types/resume";
// const API_URL = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
// Helper function to retry with exponential backoff
const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> => {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;

      // Don't retry on client errors (4xx) except 429 (rate limit)
      if (error.status && error.status >= 400 && error.status < 500 && error.status !== 429) {
        throw error;
      }

      // Don't retry on last attempt
      if (attempt === maxRetries - 1) {
        break;
      }

      // Exponential backoff: wait 1s, 2s, 4s...
      const delay = baseDelay * Math.pow(2, attempt);
      console.log(`Retry attempt ${attempt + 1}/${maxRetries} after ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError || new Error("Unknown error occurred");
};

export const analyzeResume = async (
                                      file: File | null,
                                      text: string = "",
                                      jobDescription?: string
                                    ): Promise<AnalyzeResponse> => {
  try {
    const requestFn = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000); // 60 second timeout

      try {
        let response: Response;

        if (file) {
          // PDF upload mode
          const formData = new FormData();
          formData.append("resume", file);
          if (jobDescription) {
            formData.append("jobDescription", jobDescription);
          }

          response = await fetch(`${API_BASE_URL}/api/analyze`, {
            method: "POST",
            body: formData,
            signal: controller.signal,
          });
        } else if (text.trim()) {
          // Text paste mode
          const body: any = { resumeText: text };
          if (jobDescription) {
            body.jobDescription = jobDescription;
          }

          response = await fetch(`${API_BASE_URL}/api/analyze`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
            signal: controller.signal,
          });
        } else {
          throw new Error("Please provide either a PDF file or resume text");
        }

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          const errorMessage = errorData.reason || errorData.message || errorData.error || `Server error: ${response.status}`;
          const error: any = new Error(errorMessage);
          error.status = response.status;
          throw error;
        }

        const data: AnalyzeResponse = await response.json();

        if (!data.success || !data.data) {
          throw new Error("Invalid response format from server");
        }

        return data;
      } catch (error: any) {
        clearTimeout(timeoutId);

        if (error.name === "AbortError") {
          const timeoutError: any = new Error("Request timed out. Please try again or check your internet connection.");
          timeoutError.isTimeout = true;
          throw timeoutError;
        }

        throw error;
      }
    };

    return await retryWithBackoff(requestFn, 3, 1000);
  } catch (error: any) {
    if (error.isTimeout || error.message.includes("timeout")) {
      throw new Error("Request timed out. Please try again or check your internet connection.");
    }

    if (error.message) {
      throw error;
    }

    throw new Error("Resume analysis failed. Please try again.");
  }
}; 