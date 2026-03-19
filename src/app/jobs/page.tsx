"use client";import { ArrowLeft } from "lucide-react";import Link from "next/link";
const jobs=[{age:"14-15",list:["Babysitting","Pet sitting","Lawn care","Tutoring younger kids","Volunteer positions"]},{age:"16-17",list:["Retail","Restaurant host/busser","Lifeguard","Camp counselor","Movie theater","Grocery store"]},{age:"18+",list:["Everything above plus:","Server/barista","Office assistant","Warehouse","Freelancing","Internships"]}];
export default function JobsPage(){return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
  <h1 className="text-2xl font-black mb-6" style={{color:"#10B981"}}>Job Ideas by Age</h1>
  <div className="space-y-4">{jobs.map(j=>(<div key={j.age} className="glass rounded-xl p-4"><p className="font-bold text-sm mb-2" style={{color:"#10B981"}}>{j.age} years old</p>{j.list.map(l=>(<p key={l} className="text-sm text-gray-400 mb-1">• {l}</p>))}</div>))}</div>
</div></div>);}
