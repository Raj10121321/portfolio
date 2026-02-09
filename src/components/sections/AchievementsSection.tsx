import React from "react";
import SectionTitle from "../ui/SectionTitle";

interface Achievement {
  icon: string;
  title: string;
  organization: string;
  period: string;
  description: string;
}

const achievements: Achievement[] = [
  {
    icon: "\uD83D\uDC54",
    title: "IEEE Chairperson",
    organization: "GUNI",
    period: "Feb 2024 – July 2024",
    description: "Led IEEE initiatives and student engagement",
  },
  {
    icon: "\uD83C\uDFA4",
    title: "Public Speaker",
    organization: "Ahmedabad Developer Club",
    period: "Mar 2023 – Dec 2025",
    description: "Shared knowledge on web development and AI/ML",
  },
  {
    icon: "\uD83E\uDD1D",
    title: "Volunteer Educator",
    organization: "Ganpat VolunTeacher",
    period: "Feb 2022 – Dec 2025",
    description: "Mentored and educated students on technology",
  },
  {
    icon: "\uD83C\uDFC6",
    title: "Hackathon Participant",
    organization: "SSIP 2022 & 2023",
    period: "Oct 2022 & Nov 2023",
    description: "Showcased innovative solutions at state-level events",
  },
  {
    icon: "\uD83C\uDF1F",
    title: "High CGPA",
    organization: "Ganpat University",
    period: "Throughout Program",
    description: "Maintained 8.43 CGPA in B.Tech program",
  },
  {
    icon: "\uD83D\uDCA1",
    title: "Project Developer",
    organization: "Multiple Platforms",
    period: "2022 – 2025",
    description: "Developed 10+ projects in various domains",
  },
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-32 px-6 bg-gray-950 border-y border-gray-800 relative"
    >
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle title="Achievements &" highlight="Recognition" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className="group relative bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 rounded-xl p-8 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h4 className="text-xl font-bold text-white mb-2">
                  {achievement.title}
                </h4>
                <p className="text-purple-400 font-semibold mb-2">
                  {achievement.organization}
                </p>
                <p className="text-gray-400 text-sm mb-4">
                  {achievement.period}
                </p>
                <p className="text-gray-300">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
