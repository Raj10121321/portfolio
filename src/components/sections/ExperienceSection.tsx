import React from "react";
import SectionTitle from "../ui/SectionTitle";

interface Experience {
  title: string;
  company: string;
  department: string;
  period: string;
  location: string;
  highlights: string[];
  accentColor: string;
  gradientOverlay: string;
  borderHover: string;
}

const experiences: Experience[] = [
  {
    title: "Trainee Software Engineer",
    company: "SilverTouch Technology Ltd.",
    department: "AIML Department",
    period: "Jul 2025 – Present",
    location: "Ahmedabad, Gujarat",
    highlights: [
      "Building scalable AI-driven solutions including RAG systems, Vector Embeddings, and OCR",
      "Contributing to enterprise-level projects: SAP Copilot, MyBotGenie, and CEIB",
      "Implementing AI/ML models and optimizing performance for production environments",
    ],
    accentColor: "text-purple-400",
    gradientOverlay: "from-purple-600/20 to-pink-600/20",
    borderHover: "hover:border-purple-500/50",
  },
  {
    title: "Software Developer Intern",
    company: "SilverTouch Technology Ltd.",
    department: "AIML Department",
    period: "Jan 2025 – Jun 2025",
    location: "Ahmedabad, Gujarat",
    highlights: [
      "Integrated and developed SAP Copilot for enterprise-level conversational AI solutions",
      "Contributed to MyBotGenie chatbot development with AI/ML-based automation",
      "Worked with modern tech stack including Python, FastAPI, and Vector Databases",
    ],
    accentColor: "text-pink-400",
    gradientOverlay: "from-pink-600/20 to-red-600/20",
    borderHover: "hover:border-pink-500/50",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-32 px-6 bg-gray-950 border-y border-gray-800 relative"
    >
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle title="Professional" highlight="Experience" />

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`group relative bg-gray-900/50 border border-gray-800 ${exp.borderHover} rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 overflow-hidden`}
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${exp.gradientOverlay} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              ></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-white">
                      {exp.title}
                    </h4>
                    <p className={`text-lg ${exp.accentColor} font-semibold`}>
                      {exp.company} &bull; {exp.department}
                    </p>
                  </div>
                  <span className="text-gray-400">{exp.period}</span>
                </div>
                <p className="text-gray-300 mb-4">{exp.location}</p>
                <ul className="space-y-3 text-gray-300">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex gap-3">
                      <span className={exp.accentColor}>&#9657;</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
