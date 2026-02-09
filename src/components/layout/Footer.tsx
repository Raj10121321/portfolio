import React from "react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/sujalpatel187",
    hoverColor: "hover:bg-purple-600",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sujal-patel-08209322a/",
    hoverColor: "hover:bg-blue-600",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.752h3.554v1.375c.427-.659 1.189-1.595 2.894-1.595 2.114 0 3.693 1.38 3.693 4.346v5.626zM5.337 9.433c-1.144 0-1.915-.758-1.915-1.707 0-.956.771-1.708 1.958-1.708 1.187 0 1.915.752 1.938 1.708 0 .949-.751 1.707-1.981 1.707zm1.581 11.019H3.656V9.693h3.262v10.759zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-black/50 py-12 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex justify-center gap-6 mb-8">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-full bg-gray-900 ${social.hoverColor} flex items-center justify-center transition-all duration-300`}
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 font-medium">
            &copy; 2024 Sujal Patel. All rights reserved. | Built with Next.js
            &amp; Tailwind CSS
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-pink-500 to-red-500">
              .
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
