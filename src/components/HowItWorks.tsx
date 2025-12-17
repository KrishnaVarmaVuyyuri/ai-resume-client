import analyzeIcon from "../assets/pic1.svg";
import optimizeIcon from "../assets/pic2.svg";
import matchIcon from "../assets/pic3.svg";
import improveIcon from "../assets/pic4.svg";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

export default function HowItWorks() {
  const features: Feature[] = [
    {
      title: "AI Resume Analysis",
      description:
        "Upload your resume or paste text to instantly analyze it using AI-powered ATS logic. Our advanced algorithm scans your document in seconds, identifying strengths and weaknesses that might prevent your resume from reaching human recruiters. Get immediate feedback on formatting issues and content gaps.",
      icon: analyzeIcon,
    },
    {
      title: "Keyword Optimization",
      description: "Identify missing keywords and optimize your resume to improve ATS compatibility. Our AI examines industry-specific terminology, technical skills, and role-relevant phrases that hiring managers search for. Receive tailored suggestions based on your target industry to ensure your application ranks higher in automated screening systems",
      icon: optimizeIcon,
    },
    {
      title: "Job Description Matching",
      description:
        "Compare your resume with a job description to get an accurate match percentage. Our intelligent matching algorithm analyzes requirements, qualifications, and preferred skills to show you exactly where you align. Get a detailed breakdown of matched skills, missing competencies, and transferable experience that you may have overlooked.",
      icon: matchIcon,
    },
    {
      title: "Actionable Improvements",
      description:
        "Receive clear and practical suggestions to improve clarity, structure, and impact. Our AI doesn't just point out problems—it provides specific, implementable recommendations you can apply immediately. Learn how to quantify achievements, eliminate weak language, and present your experience in ways that capture attention.",
      icon: improveIcon,
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 space-y-20">
      {features.map((feature, index) => {
        const reverse = index % 2 !== 0;

        return (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 "
          >
            {/* ICON */}
            <div
              className={`flex justify-center items-center ${reverse ? "md:order-2" : ""
                }`}
            >
              <img
                src={feature.icon}
                alt={feature.title}
                className="w-28 h-28 md:w-40 md:h-40"
              />
            </div>

            {/* TEXT */}
            <div
              className={`text-base md:text-left ${reverse ? "md:order-1 md:text-right" : ""
                }`}
            >
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4 flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 100" className="w-full max-w-xs size-20">
                  <path
                    d="m274.98 16.32-3.42-.24c-8.82-0.96-17.52-2.1-27.48-3-16.32-1.92-31.2 0.6-56.28-2.46-2.88-0.3-0.96 0.66-13.2 0.66-24-0.06-64.8-3.6-90.72-6.3-16.62-1.86-34.32-2.82-50.04 2.88l-2.52 1.26q-6.36-0.18-12.66 1.02c-0.9 0.18-1.5 0.84-2.16 1.44-1.14 1.2 0.6 2.94-1.44 3.54-1.02 0.36-2.16 0.54-2.94 1.32-0.6 0.6-0.54 1.62-1.14 2.28-0.3 0.42-0.9 0.78-0.78 1.32s1.08 0.36 1.44 0.6q0.24 0.24 0.48 0.66 0.6 0.54 1.08 1.26 0.42 0.78 1.44 0.9c0.3 0.18 3.96 0.48 2.46 0.78-6.72 1.26-4.26 0.36-9.96 0.6-0.54 0-1.2 0.18-1.44 0.72-0.54 1.26 1.02 3-0.48 3.9-1.2 0.36-0.96 1.68-0.96 2.64 0 1.2-0.3 1.98-0.3 3.12 0 0.84 0.3 1.62 0.36 2.4 0.18 1.8 0.3 2.58 3.12 3.54q1.26 0.24 1.74 1.14c0.24 0.66 0.12 1.32 0.24 1.98 0.36 2.76 2.94 0.84 3.18 3.36q0.24 1.02-0.3 1.32-0.66 0.18-0.96 0.72c-0.36 0.78 0.24 1.98 0 2.76s-0.84 1.62 0 2.28c0.42 0.42 1.38 0.6 1.5 0.84 0.12 0.54-2.1 0.54-1.74 2.22 0.12 1.02-0.66 1.38-1.68 1.8-0.78 0.36-1.5 0.6-1.62 1.26 0 0.78 0 1.74 0.48 2.4 1.5 1.2 3.66 1.74 5.46 2.4 1.08 0.9 3.84 1.56-0.24 3.84-5.46 0.06-5.76-0.3-6.96 1.62-0.72 1.2-0.36 2.76-0.36 4.14 0 1.14 0.42 2.28 0.54 3.42 0.36 2.1 1.38 1.5 2.46 2.1 0.72 0.42 1.14 1.14 0 0.9s-2.46 0.12-2.4 1.44q0.12 0.78 0.12 1.5c-0.24 0.96-1.32 1.08-0.42 3.66 0.42 0.96 0.78 2.1 1.68 2.52 0.78 0.36 1.8 0.12 2.52 0.54 0.66 0.3 1.26 1.44 0.9 2.16-0.24 0.36-0.84 0.36-1.26 0.48-1.2 0.36-1.32 1.5-2.7 1.2-1.56-0.12-1.5 0.72-0.78 1.92q0.6 1.02 1.74 1.14c4.32 0.66 8.76 1.62 13.14 1.26q2.16 0.24 4.26 0.36c37.8 3.24 35.58 3.18 42.72 3.3 1.26-0.54-0.72-4.02 1.62-4.86 4.5-1.44 8.04 4.56 12.48 3.9 2.04-0.3 0.54-3.9 2.58-3 3.3 1.44 6.66 3.36 10.14 4.86q0.84 0.3 1.74 0.3 10.32 0 20.76-0.54c1.8-0.18 0.42-2.64 2.52-2.88 4.08-0.6 11.46 3 13.5 1.08 0.84-0.72 0.42-2.16 1.98-1.98 1.98 0.18 3.66 1.26 5.58 0.96 3.18-0.48 6.36-1.44 9.6-1.62 14.52-0.18 27.54-3.66 42.06-5.4 15.48-0.36 20.46-0.3 35.64-3h0.84c0.48 0.12 0.96 0.06 2.88 0 11.1-0.18 10.44 0.72 12.12-0.18 0.48-0.36 0.66-0.72 1.14-0.72 1.92 0 4.86 0.36 9.24 0.36 0.96 0 2.04 0.12 2.88-0.42 0.72-0.6 0.54-1.2 1.92-1.2 6.12 0.06 6.96 0 7.5-0.36s0.3-1.08-0.3-1.26c-5.7-0.6-13.74-0.12-16.98-0.48-0.66 0-0.96-1.02-0.48-1.44 2.1-2.16 4.26-2.28 7.5-2.46q1.68-0.12 3.18-0.54c2.4-0.84 1.02-1.74-0.96-1.8-2.28-0.18-5.04 0.24-7.2-0.84q-0.42-0.36-0.18-1.02 11.88-0.9 23.88-0.54 2.1-0.06 2.94-1.5h0.6c1.98 0 3.06-1.32 3.36-2.76q0.42-0.12 0.48-0.54v-2.64c0.24-0.3 0.24-0.9-0.6-0.96-0.48-0.24-1.98-0.24-2.52-0.24-0.78-0.06-0.78-0.12-0.9 0l-5.4-0.24c0.18-0.54 0.24-1.02 0.84-1.14 0.78-0.18 2.1 0 2.7-0.6 0.42-0.42 0.72-1.02 1.38-1.08 3.12-0.3 4.08-0.06 4.86-0.9 0.48-0.54 1.14-1.32 1.02-1.92q-0.12-0.36 0.18-0.24c2.04-0.18 5.7 0 6.54-0.48 0.6-0.3 0.48-1.02 0-1.26l-0.18-0.06h-0.12c-0.84-0.24-1.86 0-2.7-0.18q-0.36-0.12-0.12-0.66 0.3-0.9-0.6-1.2c-2.1-0.24-4.08 0.3-6.24 0.24-1.98 0-4.26 0.48-6.18-0.12-0.12 0-0.48-0.12-0.42-0.24 0-0.18 0.54-0.18 1.14-0.18 0.84 0 2.04-0.66 1.14-1.44q-0.42-0.24-0.9-0.24h-2.76q0.6 0 0.66-0.18h0.6c0.42 0 0.72-0.54 0.54-0.9l0.12-0.3q0-0.24-0.18-0.42l-0.36-0.18c-0.54-0.3-5.7 0.48-10.08-0.12l1.08-0.12c0.6-0.06 1.8-0.24 1.92-0.78 0-1.74 0-1.02-0.18-2.28 0.24-0.24 0.84-0.66 0.54-0.9-0.36-0.3-2.04-0.9-2.52-0.9 0.9-0.3 1.74 0 2.64-0.24q2.94-0.3 5.88-0.36c0.78 0 0.72-1.08 0-1.2h-0.24c4.74-0.36 6.3-0.12 6.6-1.08 0.18-1.2-1.38-0.96-2.04-1.14q-0.12-0.12 0-0.3 1.08-1.32-0.12-1.8c-3.06-0.6-6.24-0.48-9.3-0.96l0.06-0.06 0.9-0.06q3.12-0.18 6.18-0.6c0.54-0.12 1.26-0.3 1.32-0.9 0-0.48-0.42-0.78-0.72-1.08-0.42-0.48 0-1.62-0.6-2.04q-0.54-0.42-1.26-0.42l-5.46-0.3q0-0.24-0.18-0.48 1.92-0.06 3.84-0.36l6.06-0.12c0.9 0.24 2.04 0.24 3.9 0 1.2 0 2.52 0.36 3.6-0.06 1.62-0.72-0.84-3.66 1.38-3.54l4.62-0.06q1.32-0.06 1.92-1.2c0.3-0.54 0.6-1.32 0-1.8q-0.6-0.42-1.56-0.54-0.96-0.24-0.24-0.36c0.72-0.12 1.86-0.06 2.04-1.02q0.18-0.96 0.3-1.86c0.24-1.14 0.84-2.04 0.78-3.18-0.24-1.68 0-3.54-1.02-4.86-0.6-0.6-1.68-0.54-2.64-0.66l-4.26-0.42c-4.98-0.36-8.16-0.3-13.08-0.72Z"
                    fill="#000"
                  />
                  <text
                    className="fill-white font-bold"
                    x="150"
                    y="54"
                    fontSize="20"
                    textAnchor="middle"

                  >
                    {feature.title}
                  </text>
                </svg>
              </h3>
              <p className="text-gray-600 text-justify md:text-lg leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
