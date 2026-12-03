# LessonLoom

AI platform for teachers, students and schools. Next.js 15 · TypeScript · Tailwind · Supabase · Gemini.

## Setup
1. `npm install`, copy `.env.example` to `.env.local` and fill it in.
2. Run `supabase/migrations/001_init.sql` in the Supabase SQL editor (all objects are prefixed `ll_`).
3. Add `GEMINI_API_KEY` (server-side) to enable the AI tools.
4. `npm run dev`. Deploy to Vercel with the same env vars.

## Activating paid plans
Selar redirects are not proof of payment. After verifying a payment, update `ll_subscriptions` (SQL at the bottom of the migration). Users cannot change their own plan (RLS).

## Status
Working and tested: public site, sign-up, sign-in, sign-out, protected routes, dashboard, settings.
Needs setup before it works: database tables (migration), `GEMINI_API_KEY` (AI generation returns a clear 503 without it).
Placeholders: testimonials, privacy/terms text.
