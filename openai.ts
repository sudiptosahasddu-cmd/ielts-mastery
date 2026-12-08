import OpenAI from "openai";

export function getOpenAI() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY is missing. Add it to your Replit Secrets or .env.local.");
  return new OpenAI({ apiKey: key });
}
export const MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";
