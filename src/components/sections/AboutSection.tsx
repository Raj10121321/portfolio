import React from "react";
import SectionTitle from "../ui/SectionTitle";

const stats = [
  { value: "5+", label: "Languages", gradient: "from-purple-400 to-pink-400", hoverBorder: "hover:border-purple-500/50" },
  { value: "10+", label: "Projects", gradient: "from-pink-400 to-red-400", hoverBorder: "hover:border-pink-500/50" },
  { value: "3+", label: "Certifications", gradient: "from-red-400 to-pink-400", hoverBorder: "hover:border-red-500/50" },
  { value: "1+", label: "Years Experience", gradient: "from-purple-400 via-pink-400 to-red-400", hoverBorder: "hover:border-purple-500/50" },
];

const aboutParagraphs = [
  "I'm a passionate Software Developer with a strong foundation in AI/ML technologies and full-stack development. Currently working as a Trainee Software Engineer at SilverTouch Technology Ltd., I specialize in building scalable AI-driven solutions.",
  "My expertise spans across modern web frameworks like Next.js, backend technologies including Node.js and FastAPI, and AI/ML tools like RAG systems and Vector Embeddings. I'm committed to writing clean, maintainable code and creating intuitive user experiences.",
  "Beyond development, I'm an active member of the developer community, serving as IEEE Chairperson and public speaker at Ahmedabad Developer Club. I love contributing to open-source and mentoring aspiring developers.",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-32 px-6 bg-gray-950 border-y border-gray-800 relative"
    >
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle title="About" highlight="Me" />

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-6 text-gray-300">
            {aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`bg-gray-900/50 border border-gray-800 ${stat.hoverBorder} p-8 rounded-xl transition-all duration-300 group`}
              >
                <div
                  className={`text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r ${stat.gradient} mb-2 group-hover:scale-110 transition-transform`}
                >
                  {stat.value}
                </div>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
