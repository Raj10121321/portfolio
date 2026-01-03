import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sujal - Full Stack Developer Portfolio",
  description:
    "Showcase of my projects, skills, and experience as a full stack developer",
  keywords: [
    "portfolio",
    "developer",
    "full stack",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Sujal" }],
  openGraph: {
    title: "Sujal - Full Stack Developer Portfolio",
    description:
      "Showcase of my projects, skills, and experience as a full stack developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
