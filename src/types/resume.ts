export interface ResumeAnalysis {
  atsScore: number;
  matchPercentage?: number; // Match percentage when JD is provided
  skills: string[];
  missingSkills: string[];
  strengths: string[];
  improvements: string[];
  matchedSkills?: string[]; // Skills that match JD requirements
  jdRequirements?: string[]; // Key requirements from JD
}

export interface AnalyzeResponse {
  success: boolean;
  data: ResumeAnalysis;
}