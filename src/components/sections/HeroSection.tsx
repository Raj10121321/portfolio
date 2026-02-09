"use client";

import React from "react";

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const contactInfo = [
  { label: "Email", value: "sujalpatel1882@gmail.com" },
  { label: "Phone", value: "+91-9558297717" },
  { label: "Location", value: "Ahmedabad, Gujarat" },
];

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Elements */}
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
              onClick={() => onNavigate("experience")}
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
              onClick={() => onNavigate("contact")}
              className="px-8 py-3 border-2 border-gray-600 hover:border-purple-500 text-gray-300 hover:text-white rounded-lg font-semibold transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 pt-12 max-w-2xl mx-auto">
            {contactInfo.map((info) => (
                <div
                key={info.label}
                className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 w-fit mx-auto"
                >
                <p className="text-gray-400 text-sm">{info.label}</p>
                <p className="text-white font-semibold">{info.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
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
  );
}
