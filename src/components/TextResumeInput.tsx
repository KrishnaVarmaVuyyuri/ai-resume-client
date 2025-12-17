
import { Type } from "lucide-react";

interface TextResumeInputProps {
  text: string;
  setText: (value: string) => void;
}

export default function TextResumeInput({ text, setText }: TextResumeInputProps) {
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  return (
    <div className="">
      <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
        <Type className="w-6 h-6 " />
        Paste Resume Text
      </h2>

      <p className="text-gray-600 mb-6">
   Minimum recommended length: 200+ characters.
      </p>

      {/* Text area container */}
      <div className="relative">
        <textarea
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your resume here..."
          className="w-full p-4 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-950 resize-none"
        />

        {/* Character counter */}
        <div className="absolute bottom-3 right-4 text-xs text-gray-500">
          {wordCount} words • {charCount} characters
        </div>
      </div>

      {/* Tips */}
      <div className="mt-1.5 text-xs text-gray-500 text-center">
        Tip: Include complete resume text for best AI accuracy.
      </div>
    </div>
  );
}
