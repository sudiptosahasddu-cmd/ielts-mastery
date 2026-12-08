import { NextResponse } from "next/server";
import { getOpenAI, MODEL } from "@/lib/openai";

export async function POST(req: Request) {
  try {
    const { transcript, part, topic } = await req.json();
    if (!transcript || transcript.trim().length < 20) {
      return NextResponse.json({ error: "Please provide a longer transcript before assessment." }, { status: 400 });
    }
    const openai = getOpenAI();
    const result = await openai.chat.completions.create({
      model: MODEL,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `You are an IELTS Speaking examiner and coach. Evaluate the supplied transcript using Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation. Important: a transcript alone cannot reliably assess pronunciation. Mark pronunciation as "not_assessable_from_transcript" and explain that audio is required. Give an unofficial practice estimate, never claim it is an official IELTS score. Return JSON: overall_estimate, criteria array (name, band_or_status, rationale, improvements), strengths array, priority_fixes array, upgraded_phrases array, follow_up_questions array, pronunciation_note string.` },
        { role: "user", content: `Speaking part: ${part}\nTopic: ${topic || "Not supplied"}\nTranscript:\n${transcript}` }
      ],
      temperature: 0.2
    });
    return NextResponse.json({ assessment: JSON.parse(result.choices[0]?.message?.content || "{}"), model: MODEL });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Speaking assessment failed." }, { status: 500 });
  }
}
