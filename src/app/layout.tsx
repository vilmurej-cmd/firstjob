import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "FIRST JOB — Teen Career & Money Starter", description: "Your first paycheck is closer than you think." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#0F172A] text-[#F8FAFC] font-sans">{children}</body></html>; }
