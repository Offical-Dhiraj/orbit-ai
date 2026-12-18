# AI-assisted development log

The initial source was generated with ChatGPT using the supplied assignment requirements and the one-day deadline. The following are suggested follow-up prompts to run in Cursor, GitHub Copilot or Claude Code; do not claim they were used until you actually run them. Record the output and your own review.

| Suggested prompt | What to verify |
|---|---|
| Review this Next.js architecture for client/server separation and maintainability. | Secrets server-only, reusable components. |
| Review Supabase RLS and test whether a second user can change another user's project. | Ownership checks and database policies. |
| Review the Gemini API error path and rate limit. | Timeout, daily quota, no key in logs. |
| Find accessibility problems in the mobile sidebar and project form. | Keyboard focus, screen-reader labels, responsive layout. |
| Run typecheck, lint and tests; propose minimal fixes. | Inspect diffs and rerun all checks. |

## Implementation choices from initial generation
- Next.js single application instead of separate Express backend; fewer deployment moving parts.
- Supabase database policies plus explicit server-side user checks rather than only client route guards.
- Zod schemas shared between form and server, no caller-supplied owner ID.
- Gemini key in server-only environment variable, AI output rendered as plain React text.
- Daily atomic request quota, timeouts, error states and mobile-first layouts.

## Your review evidence (fill in after actual work)
Date / tool / exact prompt / response summary / files changed / why accepted or rejected / test output / screenshot. Keep any API keys out of screenshots and prompts.
