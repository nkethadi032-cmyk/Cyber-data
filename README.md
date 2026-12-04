# Cyber Tag

A mobile-first, bilingual cybersecurity learning platform platform built with Next.js and Tailwind CSS, running on Netlify.

## Included
- Landing page and topic library: CIA Triad, networking, Linux, cryptography, OWASP Top 10, VAPT, pentest fundamentals, SOC, incident response, forensics and cloud security.
- English + Telugu lesson summaries.
- Email/password sign-up, sign-in and password reset.
- Dashboard showing completed lesson and bookmark counts.
- Practice quiz, safe local-only lab examples, playbooks, cheatsheets and learning journal.
- Mark lessons complete and bookmark them; all data is private to each signed-in user.

## Stack
- Next.js (App Router) + Tailwind CSS, deployed on Netlify.
- **Netlify Identity** for email/password sign-up, sign-in and password reset.
- **Netlify Database** (managed Postgres, via Drizzle ORM) for lesson progress, bookmarks and journal notes. The schema lives in `db/schema.ts`; migrations in `netlify/database/migrations/` are applied automatically on deploy.

No API keys or environment variables are required.

## Local development
```bash
npm install
netlify dev
```
Note: Netlify Identity does not run under `netlify dev`, so sign-in only works on a deployed site (deploy previews included).

## Changing the database schema
Edit `db/schema.ts`, then run `npx drizzle-kit generate --name <describe_change>` and commit the generated migration.

## Login details
There is no pre-created shared account. Register your own email and choose your own strong password on `/login`. New accounts need email confirmation by default (configurable under Project configuration → Identity in Netlify).

## Safety
Use labs only for learning with fictional/local data, or systems you own and have explicit written permission to assess. Never test public systems without authorization.
