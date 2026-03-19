"use client";import { motion } from "framer-motion";import { ArrowRight, Briefcase } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#0F172A]">
  <section className="min-h-screen flex flex-col items-center justify-center px-4">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-center max-w-lg">
      <motion.div className="w-20 h-20 rounded-2xl green-gradient flex items-center justify-center mx-auto mb-8" whileHover={{scale:1.05}}><Briefcase size={36} className="text-white"/></motion.div>
      <h1 className="text-5xl font-black tracking-tight mb-4" style={{color:"#10B981"}}>FIRST JOB</h1>
      <p className="text-xl text-gray-400 mb-10">Your first paycheck is closer than you think.</p>
      <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
        <Link href="/resume" className="glass rounded-xl p-4 text-center hover:border-[#10B98130] transition-all">📝<p className="text-xs font-bold mt-2">Resume Builder</p></Link>
        <Link href="/interview" className="glass rounded-xl p-4 text-center hover:border-[#10B98130] transition-all">🎤<p className="text-xs font-bold mt-2">Interview Prep</p></Link>
        <Link href="/money" className="glass rounded-xl p-4 text-center hover:border-[#10B98130] transition-all">💰<p className="text-xs font-bold mt-2">Money 101</p></Link>
        <Link href="/jobs" className="glass rounded-xl p-4 text-center hover:border-[#10B98130] transition-all">🔍<p className="text-xs font-bold mt-2">Job Ideas</p></Link>
      </div>
    </motion.div>
  </section>
  <footer className="py-8 px-4 text-center"><p className="text-xs text-gray-600">A <a href="https://vilmureventures.com" className="text-gray-500">Vilmure Ventures</a> App</p></footer>
</div>);}
