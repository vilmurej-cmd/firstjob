import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{job_type,answer,question_number}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:400,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are a job interviewer for a ${job_type||"retail"} position interviewing a teen for their first job. ${answer?`They just answered: "${answer}". Give feedback and ask the next question.`:`Ask interview question #${question_number||1}.`} Be encouraging. Return JSON: {"feedback":"if applicable, feedback on their answer","question":"the interview question","tip":"one quick tip for answering this type of question"}`},
        {role:"user",content:answer||"Start the interview."}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={feedback:"",question:"Tell me about yourself.",tip:"Keep it brief — name, school, and why you want this job."}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({question:"Tell me about yourself.",tip:"Be brief and confident."});}
}
