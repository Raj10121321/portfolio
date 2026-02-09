"use client";

import React from "react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const navItems = ["home", "about", "experience", "projects", "skills", "contact"];

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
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
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => onNavigate(item)}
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
  );
}
