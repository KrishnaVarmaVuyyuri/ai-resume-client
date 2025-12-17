interface ATSScoreProps {
  score: number;
  matchPercentage?: number;
}

export default function ATSScore({ score, matchPercentage }: ATSScoreProps) {
  const safeScore = Math.min(Math.max(score, 0), 100);
  const safeMatch =
    matchPercentage !== undefined
      ? Math.min(Math.max(matchPercentage, 0), 100)
      : undefined;

  const getColor = (value: number) => {
    if (value >= 80) return "bg-green-500";
    if (value >= 60) return "bg-yellow-500";
    if (value >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  const getTextColor = (value: number) => {
    if (value >= 80) return "text-green-600";
    if (value >= 60) return "text-yellow-600";
    if (value >= 40) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <div className="bg-white  p-6">

      {/* GRID WRAPPER */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* ATS SCORE */}
        <div className="space-y-4">
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-gray-800">
              ATS Score
            </h2>
            <p className="text-sm text-gray-500">
              How well your resume passes Applicant Tracking Systems
            </p>
          </div>

          {/* Progress */}
          <div className="w-full">
            <div className="h-3 md:h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${getColor(
                  safeScore
                )}`}
                style={{ width: `${safeScore}%` }}
              />
            </div>

            <p
              className={`mt-3 text-lg md:text-xl font-bold ${getTextColor(
                safeScore
              )}`}
            >
              {safeScore} / 100
            </p>
          </div>
        </div>

        {/* JOB MATCH */}
        {safeMatch !== undefined && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                Job Match Percentage
              </h2>
              <p className="text-sm text-gray-500">
                How closely your resume matches the job description
              </p>
            </div>

            <div className="w-full">
              <div className="h-3 md:h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getColor(
                    safeMatch
                  )}`}
                  style={{ width: `${safeMatch}%` }}
                />
              </div>

              <p
                className={`mt-3 text-lg md:text-xl font-bold ${getTextColor(
                  safeMatch
                )}`}
              >
                {safeMatch}% Match
              </p>

              <p className="text-sm text-gray-600">
                Your resume aligns with{" "}
                <span className="font-semibold">{safeMatch}%</span> of the job
                requirements.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
