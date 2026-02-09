import React from "react";
import SectionTitle from "../ui/SectionTitle";

interface ContactCard {
  icon: string;
  title: string;
  value: string;
  href?: string;
  gradient: string;
  borderHover: string;
  textHover: string;
}

const contactCards: ContactCard[] = [
  {
    icon: "\uD83D\uDCE7",
    title: "Email",
    value: "sujalpatel1882@gmail.com",
    href: "mailto:sujalpatel1882@gmail.com",
    gradient: "from-purple-600 to-pink-600",
    borderHover: "hover:border-purple-500/50",
    textHover: "group-hover:text-purple-400",
  },
  {
    icon: "\uD83D\uDCF1",
    title: "Phone",
    value: "+91-9558297717",
    href: "tel:+919558297717",
    gradient: "from-pink-600 to-red-600",
    borderHover: "hover:border-pink-500/50",
    textHover: "group-hover:text-pink-400",
  },
  {
    icon: "\uD83D\uDCCD",
    title: "Location",
    value: "Ahmedabad, Gujarat",
    gradient: "from-red-600 to-orange-600",
    borderHover: "hover:border-red-500/50",
    textHover: "group-hover:text-red-400",
  },
];

const socialLinks = {
  email: "mailto:sujalpatel1882@gmail.com",
  linkedin: "https://www.linkedin.com/in/sujal-patel-08209322a/",
  github: "https://github.com/sujalpatel187",
};

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-linear-to-r from-purple-600/20 via-pink-600/20 to-red-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <SectionTitle
          title="Let's"
          highlight="Connect"
          gradient="from-purple-400 via-pink-400 to-red-400"
        />
        <p className="text-xl text-gray-400 text-center -mt-8 mb-16">
          I&apos;m always open to new opportunities and collaborations. Feel
          free to reach out!
        </p>

        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-12">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {contactCards.map((card, idx) => {
              const CardWrapper = card.href ? "a" : "div";
              const cardProps = card.href
                ? { href: card.href }
                : {};

              return (
                <CardWrapper
                  key={idx}
                  {...cardProps}
                  className={`group relative bg-linear-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 text-center ${card.borderHover} transition-all duration-300 overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  ></div>
                  <div className="relative z-10 space-y-3">
                    <div className="text-4xl">{card.icon}</div>
                    <h4 className="text-lg font-bold text-white">{card.title}</h4>
                    <p
                      className={`text-gray-400 font-semibold ${card.textHover} transition-colors text-sm`}
                    >
                      {card.value}
                    </p>
                  </div>
                </CardWrapper>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={socialLinks.email}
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
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-8 py-4 border-2 border-gray-700 hover:border-blue-500 text-white hover:bg-blue-500/10 rounded-lg font-bold text-lg transition-all duration-300 text-center"
            >
              LinkedIn
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-8 py-4 border-2 border-gray-700 hover:border-purple-500 text-white hover:bg-purple-500/10 rounded-lg font-bold text-lg transition-all duration-300 text-center"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
