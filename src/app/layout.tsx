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
  title: "Coast Connect — Smarter, Safer Ocean Navigation & Livelihoods",
  description:
    "Maritime intelligence, ocean advisories, smart fishing zones, government schemes, digital fish marketplace, and trip safety for coastal fishermen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A] selection:bg-cyan-500/20 selection:text-[#082B49]">
        {children}
      </body>
    </html>
  );
}
