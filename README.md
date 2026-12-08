# IELTS MASTERY V2

A beginner-friendly Next.js starter for an AI-assisted Academic IELTS preparation platform, configured around an intermediate learner targeting Band 8.5 with a 12-week / 2-hour-per-day plan.

## What works in this starter

- Responsive dashboard and navigation
- Daily checklist saved in the browser
- Sample Listening and Academic Reading exercises
- Writing Task 1 / Task 2 editor with word count and AI assessment API
- Speaking cue card, microphone recording, audio playback, transcription API and transcript assessment API
- AI tutor API
- Vocabulary flashcards and saved words
- Grammar mini-lesson
- Mistake notebook saved in the browser
- 12-week preparation roadmap
- Supabase database schema with row-level security policies

## Important limitations

This is a deployable starter project, not a finished commercial IELTS product. The sample Listening task uses a text script rather than authentic audio. Reading has a short demonstration passage rather than a full 40-question test. Progress is currently browser-local and the Supabase schema is supplied but not yet wired into sign-in or cloud sync. Speaking transcript assessment cannot assess pronunciation. A genuine pronunciation score needs a suitable audio-analysis pipeline and careful validation. All AI band estimates are unofficial practice feedback, not official IELTS scores.

## Run in Replit

1. Create a new **Next.js** Replit project.
2. Upload/extract this project into it, or import the ZIP into a new Replit workspace.
3. In the Shell, run `npm install`.
4. Copy `.env.example` to `.env.local` locally, or add the same values in Replit **Secrets**:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (optional; default is `gpt-4.1-mini`)
5. Run `npm run dev`.
6. Open the Replit web preview.

The AI Writing, Speaking, transcription and Tutor features require a valid OpenAI API key with API billing enabled. A ChatGPT subscription does not automatically include API usage.

## Supabase setup (optional next step)

1. Create a project at https://supabase.com/.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Add your Supabase URL and anon key to environment variables.
4. The schema includes ownership policies, but this starter's UI is not yet connected to Supabase Auth or cloud persistence. Do not claim that accounts or cloud sync are active until those are implemented and tested.

## Deploy

You can deploy the Next.js app to Vercel or use Replit Deployments. Add environment variables in the hosting provider's secret/environment settings. Never put private API keys in client-side code or variables prefixed with `NEXT_PUBLIC_`.

## Security and production checklist

Before inviting real users:
- Add Supabase Auth and protect user-specific pages/API routes.
- Add server-side authentication checks and per-user rate limits to every AI endpoint.
- Add request-size limits, abuse controls, and usage monitoring.
- Store user consent before recording audio; provide delete/export controls.
- Review privacy and retention practices for essays and voice recordings.
- Validate AI output against schemas; handle malformed output and model failures.
- Add automated tests and test mobile layouts, microphone permissions and uploads.
- Review official IELTS public band descriptors and use them transparently; never market AI estimates as official scores.

## Project structure

- `app/page.tsx` — main responsive IELTS workspace
- `app/api/writing/route.ts` — AI Writing assessment
- `app/api/speaking/route.ts` — transcript-based Speaking feedback
- `app/api/transcribe/route.ts` — audio transcription endpoint
- `app/api/tutor/route.ts` — AI tutor
- `lib/openai.ts` — server-only OpenAI client
- `supabase/schema.sql` — database tables and row-level security
