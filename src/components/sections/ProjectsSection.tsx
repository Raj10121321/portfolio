import React from "react";
import SectionTitle from "../ui/SectionTitle";

interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: string;
  gradient: string;
}

const projects: Project[] = [
  {
    title: "ExpenseMaster",
    description:
      "Personal finance management Android app with budget setting, income/expense tracking, and financial reports",
    tags: ["Kotlin", "SQLite", "Android", "XML"],
    icon: "\uD83D\uDCB0",
    gradient: "from-green-600 to-green-400",
  },
  {
    title: "SAP Copilot",
    description:
      "Enterprise-level conversational AI solution for business intelligence and automation",
    tags: ["Python", "FastAPI", "RAG", "Vector DB"],
    icon: "\uD83E\uDD16",
    gradient: "from-blue-600 to-blue-400",
  },
  {
    title: "MyBotGenie",
    description:
      "AI-powered chatbot platform with machine learning-based user interaction and automation",
    tags: ["AI/ML", "Python", "NLP", "LLM"],
    icon: "\uD83D\uDCAC",
    gradient: "from-purple-600 to-purple-400",
  },
  {
    title: "Crafted By Heritage",
    description:
      "Android app supporting women artisans with features for showcasing and selling handcrafted items",
    tags: ["Android", "Kotlin", "XML", "UI/UX"],
    icon: "\uD83C\uDFA8",
    gradient: "from-orange-600 to-orange-400",
  },
  {
    title: "All In One App",
    description:
      "Multi-utility mobile app providing web browsing, calling, photos access with Intent-based redirection",
    tags: ["Kotlin", "Android", "Intents", "Utilities"],
    icon: "\uD83D\uDCF1",
    gradient: "from-red-600 to-red-400",
  },
  {
    title: "Personal Portfolio",
    description:
      "Modern, responsive portfolio website showcasing projects and technical expertise",
    tags: ["Next.js", "React", "Tailwind", "TypeScript"],
    icon: "\uD83C\uDF10",
    gradient: "from-cyan-600 to-cyan-400",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-600 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          title="Featured"
          highlight="Projects"
          gradient="from-pink-400 to-red-400"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative bg-gray-900/50 border border-gray-800 hover:border-gray-700 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>
              <div className="relative p-8">
                <div className="text-5xl mb-4">{project.icon}</div>
                <h4 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                  {project.title}
                </h4>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1 bg-gray-800/50 border border-gray-700 text-gray-300 rounded-full text-sm font-medium group-hover:border-gray-600 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="w-full py-2 border border-gray-700 text-gray-300 hover:bg-gray-800/50 rounded-lg transition-all duration-300 font-medium">
                  View Project &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
