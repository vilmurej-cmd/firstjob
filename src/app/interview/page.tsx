"use client";import { motion } from "framer-motion";import { ArrowLeft, Send } from "lucide-react";import Link from "next/link";import { useState } from "react";
const jobTypes=["Retail","Food Service","Lifeguard","Camp Counselor","Office","Tutoring"];
export default function InterviewPage(){
  const[jobType,setJobType]=useState("Retail");const[question,setQuestion]=useState<any>(null);const[answer,setAnswer]=useState("");const[qNum,setQNum]=useState(1);const[loading,setLoading]=useState(false);
  const start=async()=>{setLoading(true);try{const res=await fetch("/api/interview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_type:jobType,question_number:1})});setQuestion(await res.json());setQNum(1)}catch{}finally{setLoading(false)}};
  const respond=async()=>{if(!answer.trim())return;setLoading(true);try{const res=await fetch("/api/interview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_type:jobType,answer,question_number:qNum+1})});setQuestion(await res.json());setQNum(q=>q+1);setAnswer("")}catch{}finally{setLoading(false)}};
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <h1 className="text-2xl font-black mb-4" style={{color:"#10B981"}}>Interview Prep</h1>
    {!question&&!loading&&<motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
      <p className="text-sm text-gray-400">Pick a job type to practice:</p>
      <div className="flex flex-wrap gap-2">{jobTypes.map(j=>(<button key={j} onClick={()=>setJobType(j)} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${jobType===j?"green-gradient text-white":"glass text-gray-400"}`}>{j}</button>))}</div>
      <button onClick={start} className="w-full py-3 rounded-xl green-gradient text-white font-bold">Start Practice Interview</button>
    </motion.div>}
    {loading&&<div className="flex items-center justify-center min-h-[40vh]"><p className="text-gray-400">Thinking...</p></div>}
    {question&&!loading&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-4">
      <p className="text-xs text-gray-500">Question {qNum}</p>
      {question.feedback&&<div className="glass rounded-xl p-4" style={{borderColor:"rgba(16,185,129,0.2)"}}><p className="text-xs text-[#10B981] mb-1">Feedback</p><p className="text-sm text-gray-300">{question.feedback}</p></div>}
      <div className="glass rounded-xl p-5"><p className="text-lg font-bold">{question.question}</p><p className="text-xs text-gray-500 mt-2">💡 {question.tip}</p></div>
      <textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Type your answer..." rows={4} className="w-full px-4 py-3 rounded-xl bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#10B981] resize-none"/>
      <button onClick={respond} disabled={!answer.trim()} className="w-full py-3 rounded-xl green-gradient text-white font-bold disabled:opacity-30 flex items-center justify-center gap-2"><Send size={14}/>Submit Answer</button>
      {qNum>=5&&<button onClick={()=>{setQuestion(null);setQNum(1)}} className="w-full py-3 rounded-xl glass text-sm font-medium">Done — New Interview</button>}
    </motion.div>}
  </div></div>);
}
