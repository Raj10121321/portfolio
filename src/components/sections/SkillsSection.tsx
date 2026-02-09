import React from "react";

interface TechItem {
  name: string;
  emoji: string;
  color: string;
}

const techRow1: TechItem[] = [
  { name: "JavaScript", emoji: "\uD83D\uDCDC", color: "from-yellow-600 to-yellow-400" },
  { name: "Python", emoji: "\uD83D\uDC0D", color: "from-blue-600 to-yellow-400" },
  { name: "Kotlin", emoji: "Kt", color: "from-purple-600 to-pink-400" },
  { name: "Java", emoji: "\u2615", color: "from-orange-600 to-red-400" },
  { name: "C", emoji: "\u00A9\uFE0F", color: "from-blue-600 to-blue-400" },
  { name: "TypeScript", emoji: "TS", color: "from-blue-600 to-cyan-400" },
  { name: "Next.js", emoji: "\u25B2", color: "from-black to-gray-700" },
  { name: "React", emoji: "\u269B\uFE0F", color: "from-blue-500 to-cyan-400" },
  { name: "Node.js", emoji: "\u2B22", color: "from-green-600 to-green-400" },
  { name: "FastAPI", emoji: "\u26A1", color: "from-orange-600 to-yellow-400" },
  { name: "Express", emoji: "\uD83D\uDE80", color: "from-gray-600 to-gray-400" },
  { name: "Tailwind CSS", emoji: "\uD83C\uDFA8", color: "from-cyan-500 to-blue-500" },
];

const techRow2: TechItem[] = [
  { name: "PostgreSQL", emoji: "\uD83D\uDC18", color: "from-blue-600 to-cyan-400" },
  { name: "MySQL", emoji: "\uD83D\uDDC4\uFE0F", color: "from-blue-600 to-blue-400" },
  { name: "MongoDB", emoji: "\uD83C\uDF43", color: "from-green-600 to-emerald-400" },
  { name: "VectorDB", emoji: "\uD83D\uDD22", color: "from-purple-600 to-pink-400" },
  { name: "Docker", emoji: "\uD83D\uDC33", color: "from-blue-600 to-cyan-400" },
  { name: "GraphQL", emoji: "\u2B1B", color: "from-pink-600 to-rose-400" },
  { name: "Hasura", emoji: "\uD83D\uDD17", color: "from-indigo-600 to-indigo-400" },
  { name: "Redis", emoji: "\uD83D\uDD34", color: "from-red-600 to-orange-400" },
  { name: "RabbitMQ", emoji: "\uD83D\uDC30", color: "from-orange-600 to-yellow-400" },
  { name: "RAG Systems", emoji: "\uD83E\uDDE0", color: "from-cyan-600 to-cyan-400" },
  { name: "OCR", emoji: "\uD83D\uDCDD", color: "from-purple-600 to-pink-400" },
  { name: "Git", emoji: "\uD83D\uDC19", color: "from-red-600 to-orange-400" },
];

interface TechCardProps {
  tech: TechItem;
}

function TechCard({ tech }: TechCardProps) {
  return (
    <div className="tech-card">
      <div className={`tech-card-overlay bg-linear-to-br ${tech.color}`}></div>
      <div className="tech-card-content">
        <div className={`tech-icon text-transparent bg-clip-text bg-linear-to-r ${tech.color}`}>
          {tech.emoji}
        </div>
        <p className="tech-name">{tech.name}</p>
      </div>
    </div>
  );
}

interface MarqueeRowProps {
  items: TechItem[];
  direction: "rtl" | "ltr";
}

function MarqueeRow({ items, direction }: MarqueeRowProps) {
  const duplicatedItems = [...items, ...items];

  return (
    <div className="mb-12">
      <div className="marquee-container h-40">
        <div className={`marquee-track marquee-${direction}`}>
          {duplicatedItems.map((tech, idx) => (
            <TechCard key={idx} tech={tech} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-32 px-6 bg-linear-to-b from-black via-gray-950 to-black relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h3 className="text-sm font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400 tracking-widest mb-4">
            TECHNOLOGIES I USE
          </h3>
          <h2 className="text-5xl font-bold mb-4">
            Tech Stack &amp;{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-red-400 to-pink-400">
              Tools
            </span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 mx-auto"></div>
        </div>

        <MarqueeRow items={techRow1} direction="rtl" />
        <MarqueeRow items={techRow2} direction="ltr" />
      </div>
    </section>
  );
}
