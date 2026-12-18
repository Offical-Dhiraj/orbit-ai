# Orbit AI — Productivity SaaS

Orbit AI is a two-module productivity workspace for students, freelancers and small teams. It uses Next.js App Router, React, TypeScript, Tailwind CSS, Supabase (Auth/Postgres/RLS) and Gemini REST. It is an MVP source package; it has not been built or deployed in the generation environment.

## Modules
- Project management: create, read, update, delete, search, filter, sorting, pagination (client-side over at most 1,000 records), real dashboard counts.
- AI assistant: contextual chat, prompt suggestions, live API-generated content, timeout/error handling, copy/reset, daily quota. Non-streaming; messages are held in browser memory only.
- Shared authentication: email/password login, registration, sign-out, protected layout and API authorization.

## Start locally (Node 22 LTS recommended)
1. Create a project at https://supabase.com/dashboard. Open SQL Editor and run the entire `supabase/schema.sql` file. Enable the email/password auth provider. In Authentication > URL Configuration set Site URL `http://localhost:3000` and add `http://localhost:3000/auth/callback` to Redirect URLs. For initial evaluation create a dedicated confirmed test account in Authentication > Users > Add user. Keep email confirmation enabled for public registration; configure SMTP for real users.
2. From project Connect / API Keys copy the project URL and publishable key (legacy anon key can also work). Never use the service role key in the browser.
3. Create a Gemini key at https://aistudio.google.com/apikey and choose a model actually enabled for that key. The sample `gemini-3.8-flash` is configurable. Review current quota/billing and set provider budget limits.
4. Copy `.env.example` to `.env.local` (PowerShell: `Copy-Item .env.example .env.local`). Replace all placeholders. Keep `GEMINI_API_KEY` server-only.
5. Run `npm install` (commit the resulting `package-lock.json`), then `npm run dev`. Visit http://localhost:3000 and sign in with the confirmed test user. Create projects and send an AI prompt.
6. Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npx playwright install chromium`, `npm run test:e2e`. Optional authenticated tests: set `E2E_EMAIL` and `E2E_PASSWORD` in the shell, using a dedicated account, before running Playwright. Start from clean test data. `npx playwright show-report` opens the report.

## Architecture
`Browser → App Router pages / reusable React components → Next Route Handlers → Supabase or Gemini`. `src/proxy.ts` refreshes session cookies; the dashboard layout and every protected API call independently check the authenticated user. PostgreSQL RLS enforces project ownership; AI quota is atomic in PostgreSQL. Route handlers validate input with Zod and restrict mutations to same-origin requests. React renders AI output as escaped text, not raw HTML. No AI secret is exposed in client bundles. Metadata, semantic elements and responsive layout are included.

## API endpoints
| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth | Login/register |
| DELETE | /api/auth | Sign out |
| GET/POST | /api/projects | List/create owned projects |
| PATCH/DELETE | /api/projects/:id | Update/delete owned project |
| POST | /api/ai | Generate assistant answer |

## Deployment
1. Create a new empty GitHub repository. Run `git init`, `git add .`, `git commit -m "feat: build Orbit AI workspace"`, `git branch -M main`, `git remote add origin YOUR_REPOSITORY_URL`, `git push -u origin main`. Ensure `.env.local` is ignored and no key appears in commits.
2. GitHub Actions runs typecheck, lint, unit/component tests, build and Playwright. Add Supabase and E2E secrets in repo Settings > Secrets and variables > Actions to run authenticated tests. Require passing CI on main via branch protection if your plan supports it.
3. On https://vercel.com/new import the GitHub repository, choose Next.js, and add all four variables from `.env.example` in Settings > Environment Variables (Production, and Preview if appropriate). Deploy. Vercel handles Git-triggered continuous deployments separately from GitHub Actions; configure deployment checks / branch protection to prevent merging failing PRs.
4. Add the exact production URL to Supabase Site URL and its `/auth/callback` to allowed Redirect URLs. Redeploy if environment variables change. Test registration, sign-in, CRUD, AI, logout, and anonymous requests on the live URL.
5. Save screenshots and actual results to `docs/TESTING-REPORT.md`. Record a walkthrough following `docs/DEMO-SCRIPT.md`. Share the accessible repo and deployed URL. Give the evaluator a test account privately if required, never commit its password.

## Limits and next steps
No billing, teams, persistent chat, or streaming. Real production usage also needs global AI spend controls, abuse prevention, account recovery, transactional SMTP, logging/monitoring, stronger cross-account tests, accessibility audit and server-side pagination. The AI daily quota is per user (20 attempts, UTC); errors may consume quota. Public registration can be abused, so set provider limits and consider turning off public signups during evaluation after creating a test user. Gemini responses may be inaccurate. No deployment or test result is claimed until verified.

## Deliverables
See `docs/DESIGN-SYSTEM.md`, `docs/AI-DEVELOPMENT.md`, `docs/TESTING-REPORT.md` and `docs/DEMO-SCRIPT.md`. These are editable Markdown documents, not fabricated evidence. Capture real screenshots and test outputs before submission.
