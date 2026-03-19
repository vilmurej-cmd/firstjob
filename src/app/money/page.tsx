"use client";import { ArrowLeft } from "lucide-react";import Link from "next/link";
const lessons=[{t:"Your First Paycheck",d:"Why it's smaller than expected (taxes, FICA explained simply)"},{t:"Opening a Bank Account",d:"What you need, where to go, checking vs savings"},{t:"Saving vs Spending",d:"The 50/30/20 rule made simple"},{t:"What's a Budget?",d:"Track where your money goes in 5 minutes"},{t:"Credit Basics",d:"For older teens: what it is and why it matters"}];
export default function MoneyPage(){return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
  <h1 className="text-2xl font-black mb-6" style={{color:"#10B981"}}>Money 101</h1>
  <div className="space-y-3">{lessons.map(l=>(<div key={l.t} className="glass rounded-xl p-4 hover:border-[#10B98120] transition-all cursor-pointer"><p className="font-bold text-sm">{l.t}</p><p className="text-xs text-gray-400 mt-1">{l.d}</p></div>))}</div>
</div></div>);}
