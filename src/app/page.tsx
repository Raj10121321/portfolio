"use client";

import React, { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-purple-500 via-pink-500 to-red-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/50">
              S
            </div>
            <h1 className="text-2xl font-bold bg-linear-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Sujal Patel
            </h1>
          </div>
          <ul className="hidden md:flex gap-8">
            {[
              "home",
              "about",
              "experience",
              "projects",
              "skills",
              "contact",
            ].map((item) => (
              <li key={item}>
                <button
                  onClick={() => scrollToSection(item)}
                  className={`capitalize text-sm font-semibold transition-all duration-300 ${
                    activeSection === item
                      ? "text-transparent bg-linear-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text"
                      : "text-gray-300 hover:text-white"
                  } relative pb-2`}
                >
                  {item}
                  {activeSection === item && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 rounded-full" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-40 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="space-y-8">
            <div>
              <p className="text-lg font-semibold text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-red-400 mb-4">
                Welcome to my portfolio
              </p>
              <h2 className="text-7xl md:text-8xl font-black leading-tight mb-6">
                Hi, I&apos;m{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-red-400">
                  Sujal Patel
                </span>
              </h2>
            </div>
            <p className="text-2xl md:text-3xl text-gray-300 font-light">
              Software Developer &amp; AI/ML Implemention
            </p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Trainee Software Engineer at SilverTouch Technology, specializing
              in AI-driven solutions, RAG systems, and full-stack development.
              Currently building scalable AI applications and conversational AI
              solutions.
            </p>
            <div className="flex gap-6 justify-center pt-8 flex-wrap">
              <button
                onClick={() => scrollToSection("experience")}
                className="group relative px-8 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-semibold overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Experience
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-pink-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-3 border-2 border-gray-600 hover:border-purple-500 text-gray-300 hover:text-white rounded-lg font-semibold transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-3 gap-6 pt-12 max-w-2xl mx-auto">
              <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-white font-semibold">
                  sujalpatel1882@gmail.com
                </p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Phone</p>
                <p className="text-white font-semibold">+91-9558297717</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Location</p>
                <p className="text-white font-semibold">Ahmedabad, Gujarat</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-32 px-6 bg-gray-950 border-y border-gray-800 relative"
      >
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl mix-blend-multiply"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold mb-4">
              About{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400">
                Me
              </span>
            </h3>
            <div className="w-24 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                I&apos;m a passionate Software Developer with a strong
                foundation in AI/ML technologies and full-stack development.
                Currently working as a Trainee Software Engineer at SilverTouch
                Technology Ltd., I specialize in building scalable AI-driven
                solutions.
              </p>
              <p className="text-lg leading-relaxed">
                My expertise spans across modern web frameworks like Next.js,
                backend technologies including Node.js and FastAPI, and AI/ML
                tools like RAG systems and Vector Embeddings. I&apos;m committed
                to writing clean, maintainable code and creating intuitive user
                experiences.
              </p>
              <p className="text-lg leading-relaxed">
                Beyond development, I&apos;m an active member of the developer
                community, serving as IEEE Chairperson and public speaker at
                Ahmedabad Developer Club. I love contributing to open-source and
                mentoring aspiring developers.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 p-8 rounded-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400 mb-2 group-hover:scale-110 transition-transform">
                  5+
                </div>
                <p className="text-gray-400 font-medium">Languages</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 hover:border-pink-500/50 p-8 rounded-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-red-400 mb-2 group-hover:scale-110 transition-transform">
                  10+
                </div>
                <p className="text-gray-400 font-medium">Projects</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 hover:border-red-500/50 p-8 rounded-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-red-400 to-pink-400 mb-2 group-hover:scale-110 transition-transform">
                  3+
                </div>
                <p className="text-gray-400 font-medium">Certifications</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 p-8 rounded-xl transition-all duration-300 group">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-red-400 mb-2 group-hover:scale-110 transition-transform">
                  1+
                </div>
                <p className="text-gray-400 font-medium">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-32 px-6 bg-gray-950 border-y border-gray-800 relative"
      >
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl mix-blend-multiply"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold mb-4">
              Professional{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400">
                Experience
              </span>
            </h3>
            <div className="w-24 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 mx-auto"></div>
          </div>

          <div className="space-y-8">
            <div className="group relative bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-white">
                      Trainee Software Engineer
                    </h4>
                    <p className="text-lg text-purple-400 font-semibold">
                      SilverTouch Technology Ltd. • AIML Department
                    </p>
                  </div>
                  <span className="text-gray-400">Jul 2025 – Present</span>
                </div>
                <p className="text-gray-300 mb-4">Ahmedabad, Gujarat</p>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-purple-400">▹</span>
                    <span>
                      Building scalable AI-driven solutions including RAG
                      systems, Vector Embeddings, and OCR
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400">▹</span>
                    <span>
                      Contributing to enterprise-level projects: SAP Copilot,
                      MyBotGenie, and CEIB
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400">▹</span>
                    <span>
                      Implementing AI/ML models and optimizing performance for
                      production environments
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="group relative bg-gray-900/50 border border-gray-800 hover:border-pink-500/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-pink-600/20 to-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-white">
                      Software Developer Intern
                    </h4>
                    <p className="text-lg text-pink-400 font-semibold">
                      SilverTouch Technology Ltd. • AIML Department
                    </p>
                  </div>
                  <span className="text-gray-400">Jan 2025 – Jun 2025</span>
                </div>
                <p className="text-gray-300 mb-4">Ahmedabad, Gujarat</p>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-pink-400">▹</span>
                    <span>
                      Integrated and developed SAP Copilot for enterprise-level
                      conversational AI solutions
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-pink-400">▹</span>
                    <span>
                      Contributed to MyBotGenie chatbot development with
                      AI/ML-based automation
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-pink-400">▹</span>
                    <span>
                      Worked with modern tech stack including Python, FastAPI,
                      and Vector Databases
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-600 rounded-full blur-3xl mix-blend-multiply"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold mb-4">
              Featured{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-red-400">
                Projects
              </span>
            </h3>
            <div className="w-24 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "ExpenseMaster",
                description:
                  "Personal finance management Android app with budget setting, income/expense tracking, and financial reports",
                tags: ["Kotlin", "SQLite", "Android", "XML"],
                icon: "💰",
                gradient: "from-green-600 to-green-400",
              },
              {
                title: "SAP Copilot",
                description:
                  "Enterprise-level conversational AI solution for business intelligence and automation",
                tags: ["Python", "FastAPI", "RAG", "Vector DB"],
                icon: "🤖",
                gradient: "from-blue-600 to-blue-400",
              },
              {
                title: "MyBotGenie",
                description:
                  "AI-powered chatbot platform with machine learning-based user interaction and automation",
                tags: ["AI/ML", "Python", "NLP", "LLM"],
                icon: "💬",
                gradient: "from-purple-600 to-purple-400",
              },
              {
                title: "Crafted By Heritage",
                description:
                  "Android app supporting women artisans with features for showcasing and selling handcrafted items",
                tags: ["Android", "Kotlin", "XML", "UI/UX"],
                icon: "🎨",
                gradient: "from-orange-600 to-orange-400",
              },
              {
                title: "All In One App",
                description:
                  "Multi-utility mobile app providing web browsing, calling, photos access with Intent-based redirection",
                tags: ["Kotlin", "Android", "Intents", "Utilities"],
                icon: "📱",
                gradient: "from-red-600 to-red-400",
              },
              {
                title: "Personal Portfolio",
                description:
                  "Modern, responsive portfolio website showcasing projects and technical expertise",
                tags: ["Next.js", "React", "Tailwind", "TypeScript"],
                icon: "🌐",
                gradient: "from-cyan-600 to-cyan-400",
              },
            ].map((project, idx) => (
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
                    View Project →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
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

          {/* Marquee Line 1: Right to Left */}
          <div className="mb-12">
            <div className="marquee-container h-40">
              <div className="marquee-track marquee-rtl">
                {[
                  {
                    name: "JavaScript",
                    emoji: "📜",
                    color: "from-yellow-600 to-yellow-400",
                  },
                  {
                    name: "Python",
                    emoji: "🐍",
                    color: "from-blue-600 to-yellow-400",
                  },
                  {
                    name: "Kotlin",
                    emoji: "Kt",
                    color: "from-purple-600 to-pink-400",
                  },
                  {
                    name: "Java",
                    emoji: "☕",
                    color: "from-orange-600 to-red-400",
                  },
                  {
                    name: "C",
                    emoji: "©️",
                    color: "from-blue-600 to-blue-400",
                  },
                  {
                    name: "TypeScript",
                    emoji: "TS",
                    color: "from-blue-600 to-cyan-400",
                  },
                  {
                    name: "Next.js",
                    emoji: "▲",
                    color: "from-black to-gray-700",
                  },
                  {
                    name: "React",
                    emoji: "⚛️",
                    color: "from-blue-500 to-cyan-400",
                  },
                  {
                    name: "Node.js",
                    emoji: "⬢",
                    color: "from-green-600 to-green-400",
                  },
                  {
                    name: "FastAPI",
                    emoji: "⚡",
                    color: "from-orange-600 to-yellow-400",
                  },
                  {
                    name: "Express",
                    emoji: "🚀",
                    color: "from-gray-600 to-gray-400",
                  },
                  {
                    name: "Tailwind CSS",
                    emoji: "🎨",
                    color: "from-cyan-500 to-blue-500",
                  },
                  {
                    name: "JavaScript",
                    emoji: "📜",
                    color: "from-yellow-600 to-yellow-400",
                  },
                  {
                    name: "Python",
                    emoji: "🐍",
                    color: "from-blue-600 to-yellow-400",
                  },
                  {
                    name: "Kotlin",
                    emoji: "Kt",
                    color: "from-purple-600 to-pink-400",
                  },
                  {
                    name: "Java",
                    emoji: "☕",
                    color: "from-orange-600 to-red-400",
                  },
                  {
                    name: "C",
                    emoji: "©️",
                    color: "from-blue-600 to-blue-400",
                  },
                  {
                    name: "TypeScript",
                    emoji: "TS",
                    color: "from-blue-600 to-cyan-400",
                  },
                  {
                    name: "Next.js",
                    emoji: "▲",
                    color: "from-black to-gray-700",
                  },
                  {
                    name: "React",
                    emoji: "⚛️",
                    color: "from-blue-500 to-cyan-400",
                  },
                ].map((tech, idx) => (
                  <div key={idx} className="tech-card">
                    <div
                      className={`tech-card-overlay bg-linear-to-br ${tech.color}`}
                    ></div>
                    <div className="tech-card-content">
                      <div
                        className={`tech-icon text-transparent bg-clip-text bg-linear-to-r ${tech.color}`}
                      >
                        {tech.emoji}
                      </div>
                      <p className="tech-name">{tech.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Marquee Line 2: Left to Right */}
          <div className="mb-12">
            <div className="marquee-container h-40">
              <div className="marquee-track marquee-ltr">
                {[
                  {
                    name: "PostgreSQL",
                    emoji: "🐘",
                    color: "from-blue-600 to-cyan-400",
                  },
                  {
                    name: "MySQL",
                    emoji: "🗄️",
                    color: "from-blue-600 to-blue-400",
                  },
                  {
                    name: "MongoDB",
                    emoji: "🍃",
                    color: "from-green-600 to-emerald-400",
                  },
                  {
                    name: "VectorDB",
                    emoji: "🔢",
                    color: "from-purple-600 to-pink-400",
                  },
                  {
                    name: "Docker",
                    emoji: "🐳",
                    color: "from-blue-600 to-cyan-400",
                  },
                  {
                    name: "GraphQL",
                    emoji: "⬛",
                    color: "from-pink-600 to-rose-400",
                  },
                  {
                    name: "Hasura",
                    emoji: "🔗",
                    color: "from-indigo-600 to-indigo-400",
                  },
                  {
                    name: "Redis",
                    emoji: "🔴",
                    color: "from-red-600 to-orange-400",
                  },
                  {
                    name: "RabbitMQ",
                    emoji: "🐰",
                    color: "from-orange-600 to-yellow-400",
                  },
                  {
                    name: "RAG Systems",
                    emoji: "🧠",
                    color: "from-cyan-600 to-cyan-400",
                  },
                  {
                    name: "OCR",
                    emoji: "📝",
                    color: "from-purple-600 to-pink-400",
                  },
                  {
                    name: "Git",
                    emoji: "🐙",
                    color: "from-red-600 to-orange-400",
                  },
                  {
                    name: "PostgreSQL",
                    emoji: "🐘",
                    color: "from-blue-600 to-cyan-400",
                  },
                  {
                    name: "MySQL",
                    emoji: "🗄️",
                    color: "from-blue-600 to-blue-400",
                  },
                  {
                    name: "MongoDB",
                    emoji: "🍃",
                    color: "from-green-600 to-emerald-400",
                  },
                  {
                    name: "VectorDB",
                    emoji: "🔢",
                    color: "from-purple-600 to-pink-400",
                  },
                  {
                    name: "Docker",
                    emoji: "🐳",
                    color: "from-blue-600 to-cyan-400",
                  },
                  {
                    name: "GraphQL",
                    emoji: "⬛",
                    color: "from-pink-600 to-rose-400",
                  },
                  {
                    name: "Hasura",
                    emoji: "🔗",
                    color: "from-indigo-600 to-indigo-400",
                  },
                  {
                    name: "Redis",
                    emoji: "🔴",
                    color: "from-red-600 to-orange-400",
                  },
                ].map((tech, idx) => (
                  <div key={idx} className="tech-card">
                    <div
                      className={`tech-card-overlay bg-linear-to-br ${tech.color}`}
                    ></div>
                    <div className="tech-card-content">
                      <div
                        className={`tech-icon text-transparent bg-clip-text bg-linear-to-r ${tech.color}`}
                      >
                        {tech.emoji}
                      </div>
                      <p className="tech-name">{tech.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section
        id="achievements"
        className="py-32 px-6 bg-gray-950 border-y border-gray-800 relative"
      >
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl mix-blend-multiply"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold mb-4">
              Achievements &amp;{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400">
                Recognition
              </span>
            </h3>
            <div className="w-24 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "👔",
                title: "IEEE Chairperson",
                organization: "GUNI",
                period: "Feb 2024 – July 2024",
                description: "Led IEEE initiatives and student engagement",
              },
              {
                icon: "🎤",
                title: "Public Speaker",
                organization: "Ahmedabad Developer Club",
                period: "Mar 2023 – Dec 2025",
                description: "Shared knowledge on web development and AI/ML",
              },
              {
                icon: "🤝",
                title: "Volunteer Educator",
                organization: "Ganpat VolunTeacher",
                period: "Feb 2022 – Dec 2025",
                description: "Mentored and educated students on technology",
              },
              {
                icon: "🏆",
                title: "Hackathon Participant",
                organization: "SSIP 2022 & 2023",
                period: "Oct 2022 & Nov 2023",
                description:
                  "Showcased innovative solutions at state-level events",
              },
              {
                icon: "🌟",
                title: "High CGPA",
                organization: "Ganpat University",
                period: "Throughout Program",
                description: "Maintained 8.43 CGPA in B.Tech program",
              },
              {
                icon: "💡",
                title: "Project Developer",
                organization: "Multiple Platforms",
                period: "2022 – 2025",
                description: "Developed 10+ projects in various domains",
              },
            ].map((achievement, idx) => (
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

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-linear-to-r from-purple-600/20 via-pink-600/20 to-red-600/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold mb-4">
              Let&apos;s{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-red-400">
                Connect
              </span>
            </h3>
            <div className="w-24 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400">
              I&apos;m always open to new opportunities and collaborations. Feel
              free to reach out!
            </p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-12">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <a
                href="mailto:sujalpatel1882@gmail.com"
                className="group relative bg-linear-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-purple-600 to-pink-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <div className="relative z-10 space-y-3">
                  <div className="text-4xl">📧</div>
                  <h4 className="text-lg font-bold text-white">Email</h4>
                  <p className=" text-gray-400 font-semibold group-hover:text-purple-400 transition-colors text-sm">
                    sujalpatel1882@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+919558297717"
                className="group relative bg-linear-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 text-center hover:border-pink-500/50 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-pink-600 to-red-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <div className="relative z-10 space-y-3">
                  <div className="text-4xl">📱</div>
                  <h4 className="text-lg font-bold text-white">Phone</h4>
                  <p className="text-gray-400 font-semibold group-hover:text-pink-400 transition-colors">
                    +91-9558297717
                  </p>
                </div>
              </a>

              <div className="group relative bg-linear-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 text-center hover:border-red-500/50 transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-red-600 to-orange-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <div className="relative z-10 space-y-3">
                  <div className="text-4xl">📍</div>
                  <h4 className="text-lg font-bold text-white">Location</h4>
                  <p className="text-gray-400 font-semibold group-hover:text-red-400 transition-colors">
                    Ahmedabad, Gujarat
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:sujalpatel1882@gmail.com"
                className="flex-1 group relative px-8 py-4 bg-linear-to-r from-purple-600 via-pink-600 to-red-600 rounded-lg font-bold text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Send Email
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/sujal-patel-08209322a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-8 py-4 border-2 border-gray-700 hover:border-blue-500 text-white hover:bg-blue-500/10 rounded-lg font-bold text-lg transition-all duration-300"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/sujalpatel187"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-8 py-4 border-2 border-gray-700 hover:border-purple-500 text-white hover:bg-purple-500/10 rounded-lg font-bold text-lg transition-all duration-300"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-black/50 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://github.com/sujalpatel187"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-900 hover:bg-purple-600 flex items-center justify-center transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/sujal-patel-08209322a/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-900 hover:bg-blue-600 flex items-center justify-center transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.752h3.554v1.375c.427-.659 1.189-1.595 2.894-1.595 2.114 0 3.693 1.38 3.693 4.346v5.626zM5.337 9.433c-1.144 0-1.915-.758-1.915-1.707 0-.956.771-1.708 1.958-1.708 1.187 0 1.915.752 1.938 1.708 0 .949-.751 1.707-1.981 1.707zm1.581 11.019H3.656V9.693h3.262v10.759zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
            </a>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 font-medium">
              © 2024 Sujal Patel. All rights reserved. | Built with Next.js
              &amp; Tailwind CSS
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-pink-500 to-red-500">
                .
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
