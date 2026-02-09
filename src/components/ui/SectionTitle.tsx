import React from "react";

interface SectionTitleProps {
  title: string;
  highlight: string;
  subtitle?: string;
  gradient?: string;
}

export default function SectionTitle({
  title,
  highlight,
  subtitle,
  gradient = "from-purple-400 to-pink-400",
}: SectionTitleProps) {
  return (
    <div className="text-center mb-16">
      {subtitle && (
        <h3 className="text-sm font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400 tracking-widest mb-4">
          {subtitle}
        </h3>
      )}
      <h3 className="text-5xl font-bold mb-4">
        {title}{" "}
        <span className={`text-transparent bg-clip-text bg-linear-to-r ${gradient}`}>
          {highlight}
        </span>
      </h3>
      <div className="w-24 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 mx-auto"></div>
    </div>
  );
}
