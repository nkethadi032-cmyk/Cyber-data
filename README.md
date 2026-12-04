# Cyber Tag

A mobile-first, bilingual cybersecurity learning platform starter built with Next.js, Tailwind CSS and Supabase.

## Included
- Landing page and topic library: CIA Triad, networking, Linux, cryptography, OWASP Top 10, VAPT, pentest fundamentals, SOC, incident response, forensics and cloud security.
- English + Telugu lesson summaries.
- Email/password sign-up and sign-in with Supabase Auth.
- Dashboard showing completed lesson and bookmark counts.
- Practice quiz, safe local-only lab examples, playbooks, cheatsheets and learning journal.
- Supabase schema with Row Level Security for private progress, bookmarks and notes.

## Setup (Android or desktop)
1. Create a free Supabase project at https://supabase.com.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. In Supabase Authentication settings, enable Email provider. For production, configure email confirmation and your site's redirect URLs.
4. Copy `.env.example` to `.env.local` and add your Supabase Project URL and anon/public key. Never put a service-role key in browser code or commit secrets.
5. Install Node.js 20+ and run:
   ```bash
   npm install
   npm run dev
   ```
6. Open `http://localhost:3000`.

## Deploy to Vercel
1. Push this folder to a GitHub repository named `cyber-tag`.
2. Import the repository in https://vercel.com/new.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under Project Settings → Environment Variables.
4. Deploy. Add the production URL to Supabase Auth → URL Configuration → Site URL and Redirect URLs.

## Login details
There is no pre-created shared account. Register your own email and choose your own strong password on `/login`. Do not share passwords or API secrets in chat.

## Current implementation notes
This is a functional starter, not a fully production-audited product. Progress/bookmark tables and RLS are prepared; lesson completion and bookmark controls can be added to each lesson in the next iteration. The journal writes notes to Supabase after login. PDF cheat-sheet export is currently browser-printable rather than a generated PDF endpoint.

## Safety
Use labs only for learning with fictional/local data, or systems you own and have explicit written permission to assess. Never test public systems without authorization.
