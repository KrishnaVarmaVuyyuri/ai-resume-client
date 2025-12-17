import { useState } from "react";
import { analyzeResume } from "../services/api";
import { FileText, Type } from 'lucide-react';
import FileUpload from "./FileUpload";
import TextResumeInput from "./TextResumeInput";



export default function ResumeUpload({ setResult, setLoading }: any) {
  const [mode, setMode] = useState<"pdf" | "text">("pdf");
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    // Prevent multiple simultaneous requests
    if (isAnalyzing) {
      return;
    }

    setError("");

    if (mode === "pdf" && !file) {
      setError("Please upload a PDF");
      return;
    }

    if (mode === "text" && text.trim().length < 200) {
      setError("Please paste full resume text (at least 200 characters)");
      return;
    }

    try {
      setIsAnalyzing(true);
      setLoading(true);
      const data = await analyzeResume(
        mode === "pdf" ? file : null,
        mode === "text" ? text : "",
        jobDescription.trim() || undefined
      );
      setResult(data);
      setError(""); // Clear any previous errors on success
    } catch (err: any) {
      const errorMessage = err.message || "Resume analysis failed. Please try again.";
      setError(errorMessage);
      console.error("Analysis error:", err);
    } finally {
      setIsAnalyzing(false);
      setLoading(false);
    }
  };

  return (
<div className="w-full space-y-8">

  {/* MODE SWITCH */}
  <div className="flex flex-col sm:flex-row justify-center rounded-xl p-1.5 gap-2 w-full">

    <button
      onClick={() => setMode("pdf")}
      className={`flex items-center gap-2.5 px-6 py-3 border border-slate-950 rounded-lg font-medium transition-all duration-200 shadow-lg ${
        mode === "pdf"
          ? "bg-slate-950 text-white shadow-lg"
          : "text-slate-600 hover:text-slate-900"
      }`}
    >
      <FileText className="w-5 h-5" />
      <span>Upload PDF</span>
    </button>

    <button
      onClick={() => setMode("text")}
      className={`flex items-center gap-2.5 px-6 py-3 border border-slate-950 rounded-lg font-medium transition-all duration-200 shadow-lg ${
        mode === "text"
          ? "bg-slate-950 text-white shadow-lg"
          : "text-slate-600 hover:text-slate-900"
      }`}
    >
      <Type className="w-5 h-5" />
      <span>Paste Text</span>
    </button>
  </div>

  {/* TWO-COLUMN GRID (PDF/TEXT LEFT • JD RIGHT) */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    {/* LEFT COLUMN → USER RESUME INPUT */}
    <div className="w-full">
      {mode === "pdf" && (
        <FileUpload file={file} setFile={setFile} />
      )}

      {mode === "text" && (
        <TextResumeInput text={text} setText={setText} />
      )}
    </div>

    {/* RIGHT COLUMN → JOB DESCRIPTION */}
    <div className="flex flex-col ">
      <label className="font-bold text-gray-800 text-2xl mb-2" >
        Job Description 
      </label>
      <p className="text-gray-600 mb-6">
        (Optional – improves match accuracy)
      </p>

      <textarea
        rows={10}
        placeholder="Paste the job description here to get an accurate match percentage..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        className="w-full  p-4 border border-gray-300 rounded-md shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-black"
      />

      <small className="text-gray-500 text-center text-xs mt-3">
        Adding a job description will provide a more accurate match percentage.
      </small>
    </div>

  </div>

  {/* ERROR */}
  {error && (
    <p className="text-red-600 font-medium text-center">{error}</p>
  )}

  {/* SUBMIT BUTTON */}
  <button
    onClick={handleAnalyze}
    disabled={isAnalyzing}
    className={`w-full py-3 rounded-md text-white font-semibold  transition-all
      ${isAnalyzing ? "bg-gray-400 cursor-not-allowed" : "bg-slate-950 hover:text-slate-700 hover:bg-white border border-slate-950"}`}
  >
    {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
  </button>

</div>


  );
}
