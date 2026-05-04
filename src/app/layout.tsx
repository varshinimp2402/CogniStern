import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";

import "./globals.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CogniStern — AI-Powered Agentic Hiring Platform",
  description:
    "Scale hiring from 15 candidates to 500+ with agentic AI interviews, multi-modal analysis, and explainable talent intelligence.",
  keywords: [
    "AI hiring",
    "agentic interviews",
    "talent intelligence",
    "video interviews",
    "recruiting automation",
  ],
  openGraph: {
    title: "CogniStern — AI-Powered Agentic Hiring Platform",
    description:
      "Agentic interviews that scale hiring with zero bias and full intelligence — from 1% to 100% candidate evaluation.",
    images: [{ url: "/cognistern/og-slide-cover.png", width: 1200, height: 630, alt: "CogniStern" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${instrument.variable} ${jetbrains.variable} font-sans min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
