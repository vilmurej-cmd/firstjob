"use client";import { motion } from "framer-motion";import { ArrowLeft, Copy, Check } from "lucide-react";import Link from "next/link";import { useState } from "react";
export default function ResumePage(){
  const[name,setName]=useState("");const[age,setAge]=useState("16");const[experience,setExperience]=useState("");const[skills,setSkills]=useState("");const[school,setSchool]=useState("");
  const[result,setResult]=useState<any>(null);const[loading,setLoading]=useState(false);const[copied,setCopied]=useState(false);
  const generate=async()=>{setLoading(true);try{const res=await fetch("/api/resume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,age,experience,skills,school})});setResult(await res.json())}catch{}finally{setLoading(false)}};
  const copyResume=()=>{if(!result)return;const text=[result.header?.name,result.objective,"","EXPERIENCE",...(result.experience||[]).map((e:any)=>`${e.title}\n${e.description}`),"","SKILLS",...(result.skills||[]),"","EDUCATION",result.education].join("\n");navigator.clipboard.writeText(text);setCopied(true);setTimeout(()=>setCopied(false),2000)};
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    {!result&&!loading&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-4">
      <h1 className="text-2xl font-black" style={{color:"#10B981"}}>Build Your Resume</h1>
      <p className="text-sm text-gray-400">Don&apos;t think you have experience? Let&apos;s find it.</p>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" className="w-full px-4 py-2.5 rounded-xl bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#10B981]"/>
      <input value={school} onChange={e=>setSchool(e.target.value)} placeholder="School name" className="w-full px-4 py-2.5 rounded-xl bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#10B981]"/>
      <textarea value={experience} onChange={e=>setExperience(e.target.value)} placeholder="Any experience: babysitting, lawn mowing, volunteering, tutoring, school clubs..." rows={3} className="w-full px-4 py-3 rounded-xl bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#10B981] resize-none"/>
      <input value={skills} onChange={e=>setSkills(e.target.value)} placeholder="Skills: organized, good with kids, reliable..." className="w-full px-4 py-2.5 rounded-xl bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#10B981]"/>
      <button onClick={generate} disabled={!name} className="w-full py-3.5 rounded-xl green-gradient text-white font-bold text-lg disabled:opacity-30">Build My Resume</button>
    </motion.div>}
    {loading&&<div className="flex items-center justify-center min-h-[50vh]"><p className="text-gray-400">Building your resume...</p></div>}
    {result&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-4">
      <div className="glass rounded-xl p-5"><p className="text-xl font-black text-center mb-1">{result.header?.name}</p><p className="text-sm text-gray-400 text-center mb-4">{result.objective}</p>
      {result.experience?.length>0&&<div className="mb-4"><p className="text-xs font-bold text-[#10B981] uppercase tracking-wider mb-2">Experience</p>{result.experience.map((e:any,i:number)=>(<div key={i} className="mb-2"><p className="text-sm font-bold">{e.title}</p><p className="text-xs text-gray-400">{e.description}</p></div>))}</div>}
      {result.skills?.length>0&&<div className="mb-4"><p className="text-xs font-bold text-[#10B981] uppercase tracking-wider mb-2">Skills</p><div className="flex flex-wrap gap-1.5">{result.skills.map((s:string,i:number)=>(<span key={i} className="px-2 py-1 rounded-full text-xs bg-[#10B98115] text-[#10B981]">{s}</span>))}</div></div>}
      {result.education&&<div><p className="text-xs font-bold text-[#10B981] uppercase tracking-wider mb-1">Education</p><p className="text-sm text-gray-400">{result.education}</p></div>}</div>
      <button onClick={copyResume} className="w-full glass rounded-xl py-3 text-sm font-medium flex items-center justify-center gap-1.5">{copied?<><Check size={14}/>Copied!</>:<><Copy size={14}/>Copy Resume Text</>}</button>
      <button onClick={()=>setResult(null)} className="w-full py-3 rounded-xl green-gradient text-white font-bold">Edit & Rebuild</button>
    </motion.div>}
  </div></div>);
}
