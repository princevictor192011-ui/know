# KNOWLY AI — MVP starter

A responsive Next.js learning platform starter with a student workspace, subject library, lesson reader, AI tutor interface, practice area, study planner, progress view, saved materials, and settings.

## Requirements
- Node.js 20.9+
- npm
- A Supabase project for real Google authentication and cloud persistence
- A WebGPU-capable browser for local browser AI (optional; model download is large)

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Authentication setup
1. Create a Supabase project.
2. Add the project URL and anon key to `.env.local`.
3. In Supabase Authentication → Providers, enable Google.
4. Configure the Google OAuth client in Google Cloud Console.
5. Add the Supabase callback URL to the Google OAuth redirect URIs.
6. Add your local and production site URLs to Supabase Auth URL Configuration.

The app shows a clear demo workspace when Supabase credentials are absent. Demo mode is local-only and is not secure multi-user authentication.

## AI modes
- **Browser AI:** The AI Tutor can load a WebLLM model directly in a compatible browser. The first model download can be several gigabytes and requires WebGPU and sufficient device memory. Use the model loader from a capable desktop computer.
- **Server AI:** Configure `AI_API_KEY`, `AI_BASE_URL`, and `AI_MODEL` to use an OpenAI-compatible API through the server route. The API key stays server-side. This mode is optional and is not enabled until configured.

## Subject content
The initial catalogue contains 12 subjects and 15 topic outlines per subject (180 topics). The lesson reader includes detailed sample lesson content to establish the required format. The remaining topic notes should be reviewed and published through the content workflow before the library is advertised as having 180 fully written lessons.

## Database
Run `supabase/schema.sql` in the Supabase SQL editor. It creates profile, conversation, message, lesson progress, bookmark, quiz attempt, and study task tables with Row Level Security.

## Production notes
Before launch:
- Add reviewed notes for all 180+ topics.
- Configure Supabase and test Google OAuth.
- Choose and test an AI model on target devices.
- Add file upload processing and private storage policies.
- Add abuse prevention, rate limits, logging, and content moderation.
- Review privacy policy, terms, retention, and data deletion flows.
