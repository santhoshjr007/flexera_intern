import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DEO Action Hub",
  description: "Dashboard for District Education Officers to track and act on ASER learning data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-[#f8fafc]">
      <body className={`${inter.variable} font-sans antialiased text-slate-900 bg-slate-50 min-h-screen flex`}>
        <Sidebar />
        <div className="flex-1 lg:ml-64 transition-all duration-300 min-h-screen flex flex-col relative">
          {/* Subtle gradient accent for the entire app background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/40 via-white to-slate-50/80 -z-10 pointer-events-none" />
          {children}
        </div>
      </body>
    </html>
  );
}
