import { AlertCircle, CheckCircle } from "lucide-react";

interface ImprovementsProps {
  list: string[];
}

export default function Improvements({ list }: ImprovementsProps) {
  if (!list || list.length === 0) {
    return (
      <div className="bg-white rounded-2xl border p-6 text-center">
        <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-3" />
        <p className="text-gray-600 font-medium">
          Your resume looks good! No major improvements suggested
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border  p-6 space-y-6">
      
      {/* HEADER */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800">
          Suggested Improvements
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Actionable tips to improve your ATS score and job match
        </p>
      </div>

      {/* LIST */}
      <ul className="space-y-4">
        {list.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 p-4  border-l-4 border-teal-500 bg-teal-50/50"
          >
            <AlertCircle className="w-5 h-5 text-teal-600 mt-1 flex-shrink-0" />

            <p className="text-gray-700 leading-relaxed">
              {item}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
