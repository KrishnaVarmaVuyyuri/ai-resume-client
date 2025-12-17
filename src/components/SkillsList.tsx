interface SkillsListProps {
  skills: string[];
  missing: string[];
  matchedSkills?: string[];
  jdRequirements?: string[];
}

export default function SkillsList({
  skills,
  missing,
  matchedSkills = [],
  jdRequirements = [],
}: SkillsListProps) {
  return (
    <div className="space-y-8">

      {/* JOB REQUIREMENTS */}
      {jdRequirements.length > 0 && (
        <section className="bg-white   p-5 ">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">
            Job Requirements
          </h3>

          <div className="flex flex-wrap gap-2">
            {jdRequirements.map((req, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-full text-sm
                           bg-blue-50 text-blue-700 border border-blue-200"
              >
                {req}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* MATCHED SKILLS */}
      {matchedSkills.length > 0 && (
        <section className="bg-white p-5 ">
          <h3 className="text-lg font-semibold text-green-600 mb-4">
            Matched Skills
          </h3>

          <div className="flex flex-wrap gap-2">
            {matchedSkills.map((skill, idx) => (
              <span
                key={idx}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm
                           bg-green-50 text-green-700 border border-green-200"
              >
                ✓ {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ALL SKILLS */}
      {skills.length > 0 && (
        <section className="bg-white  p-5 ">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            All Skills Found
          </h3>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-full text-sm
                           bg-gray-100 text-gray-800 border border-gray-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* MISSING SKILLS */}
      {missing.length > 0 && (
        <section className="bg-white  p-5">
          <h3 className="text-lg font-semibold text-red-600 mb-4">
            Missing Skills
          </h3>

          <div className="flex flex-wrap gap-2">
            {missing.map((skill, idx) => (
              <span
                key={idx}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm
                           bg-red-50 text-red-700 border border-red-200"
              >
                ✗ {skill}
              </span>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
