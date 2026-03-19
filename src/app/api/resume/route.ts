import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{name,age,experience,skills,school}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:600,response_format:{type:"json_object"},
      messages:[{role:"system",content:`Generate a professional first resume for a ${age}-year-old teen named ${name}. Frame ALL experience professionally — babysitting=childcare, lawn mowing=landscape maintenance. Return JSON: {"header":{"name":"","email_placeholder":"your@email.com","phone_placeholder":"(555) 555-5555"},"objective":"2-sentence professional objective","experience":[{"title":"professional title","description":"2-3 professional bullet points"}],"skills":[""],"education":"","activities":[""]}`},
        {role:"user",content:`Name: ${name}. Age: ${age}. Experience: ${experience}. Skills: ${skills}. School: ${school}.`}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={header:{name:name||"Your Name"},objective:"Hard-working student seeking first job opportunity.",experience:[],skills:[],education:"",activities:[]}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({header:{name:"Your Name"},objective:"Seeking first job.",experience:[],skills:[],education:"",activities:[]});}
}
