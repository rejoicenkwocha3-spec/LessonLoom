# Deploy LessonLoom to Vercel

1. **Database** – Supabase Dashboard → SQL Editor → paste `supabase/migrations/001_init.sql` → Run.
2. **Supabase auth URLs** – Authentication → URL Configuration: set Site URL to your Vercel/domain URL and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs (needed for password reset).
3. **Vercel** – Add New Project → import `rejoicenkwocha3-spec/LessonLoom` (production branch: merge the work branch into `main` first).
4. **Environment variables** (Project → Settings → Environment Variables), see `.env.example`:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, `GEMINI_MODEL`, the three `NEXT_PUBLIC_SELAR_*_URL`, `NEXT_PUBLIC_SITE_URL`.
5. Deploy. Then smoke-test: sign up, run a tool, check My library and Billing.
6. **Custom domain** – Project → Settings → Domains.
7. **Activating a buyer** – after confirming a Selar payment, run the UPDATE at the bottom of the migration for their email.
