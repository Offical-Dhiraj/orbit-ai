# Orbit AI — AI-Powered SaaS Dashboard

Orbit AI is a responsive productivity and project management web application built with Next.js, TypeScript and Tailwind CSS. It combines a personal project workspace with a generative AI assistant, helping students, developers, freelancers and small teams plan tasks, organize projects and work more efficiently.

**Live application:** [orbit-ai-niam.onrender.com](https://orbit-ai-niam.onrender.com)  
**GitHub repository:** [Offical-Dhiraj/orbit-ai](https://github.com/Offical-Dhiraj/orbit-ai)

## Project objective

Build a maintainable, secure and responsive SaaS dashboard that demonstrates frontend engineering, full-stack API integration, authentication, Generative AI, automated testing and cloud deployment.

## Key features

### Module 1 — Project management

- Dashboard displaying total, active and completed projects.
- Create, view, edit and delete project records.
- Search, filter by status, sort by name or creation date, and navigate pages.
- Project statuses: Planned, In progress and Completed.
- User-specific project data stored in PostgreSQL.
- Loading, empty, validation and API error states.

### Module 2 — AI assistant

- Conversational assistant powered by the Google Gemini API.
- Generate project plans, task breakdowns, summaries and productivity suggestions.
- Suggested prompts, contextual conversation, copy response and reset chat.
- Dynamic AI-generated content, with loading and error handling.
- Server-side API calls with a 45-second request timeout and a per-user daily quota of 20 requests.
- AI API keys are never sent to the browser.

### Shared application features

- Email/password registration, login and logout using Supabase Auth.
- Protected dashboard routes and authenticated API endpoints.
- Responsive layout with desktop sidebar and mobile navigation.
- Reusable buttons, forms, cards, alerts and status indicators.
- Input validation using Zod.
- Row Level Security (RLS) to isolate each user's database records.

## Technology stack

| Technology | Purpose |
| --- | --- |
| Next.js (App Router) | Full-stack framework and routing |
| React | Reusable UI components |
| TypeScript | Static typing and maintainability |
| Tailwind CSS | Responsive styling |
| Lucide React | Interface icons |
| Supabase Auth | User authentication and sessions |
| Supabase PostgreSQL | Persistent data storage and RLS |
| Google Gemini API | Generative AI responses |
| Zod | Client- and server-side input validation |
| Vitest | Unit testing |
| React Testing Library | Component testing |
| Playwright | End-to-end browser testing |
| GitHub Actions | Continuous integration |
| Render | Cloud deployment |

## Application architecture

```mermaid
flowchart TD
    U[User / Browser] --> UI[Next.js UI]
    UI --> P[Project Management]
    UI --> A[AI Assistant]
    P --> API[Next.js Route Handlers]
    A --> API
    API --> AUTH[Supabase Auth]
    API --> DB[PostgreSQL / RLS]
    API --> AI[Gemini API]
```

The frontend communicates with Next.js Route Handlers through same-origin HTTP requests. The backend verifies user identity, validates input and checks project ownership. Supabase stores projects and AI quota data, while the Gemini API generates assistant responses. The database and AI services are accessed through the server; the AI secret stays server-side.

## Project structure

```text
orbit-ai/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── AI-DEVELOPMENT.md
│   ├── DESIGN-SYSTEM.md
│   ├── TESTING-REPORT.md
│   └── DEMO-SCRIPT.md
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/route.ts
│   │   │   ├── projects/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/route.ts
│   │   │   └── ai/route.ts
│   │   ├── auth/callback/route.ts
│   │   ├── dashboard/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   └── ai/page.tsx
│   │   ├── login/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ai-chat.tsx
│   │   ├── auth-form.tsx
│   │   ├── project-form.tsx
│   │   ├── projects-workspace.tsx
│   │   ├── shell.tsx
│   │   └── ui.tsx
│   ├── lib/
│   │   ├── supabase/server.ts
│   │   ├── http.ts
│   │   ├── projects.ts
│   │   ├── types.ts
│   │   └── validation.ts
│   └── proxy.ts
├── supabase/schema.sql
├── tests/
│   ├── unit/
│   ├── components/
│   ├── e2e/
│   └── setup.ts
├── .env.example
├── .gitignore
├── package.json
├── next.config.ts
├── playwright.config.ts
├── vitest.config.ts
├── tsconfig.json
└── README.md
```

## UI/UX and design system

Orbit AI uses a clean, consistent workspace with a dark navigation panel, light content area and indigo accent color.

| Design token | Value |
| --- | --- |
| Primary | `#4F46E5` |
| Sidebar | `#0F172A` |
| Background | `#F5F7FB` |
| Primary text | `#172033` |
| Secondary text | `#526179` |
| Borders | `#DCE3ED` |
| Typography | Inter / system sans-serif |

The layout adapts to desktop, tablet and mobile screens. Forms use descriptive labels, keyboard-accessible controls and visible focus states. The application uses semantic HTML, page metadata and reusable UI primitives instead of duplicated styles.

See [Design System](docs/DESIGN-SYSTEM.md) for screen wireframes and detailed design guidelines.

## Application routes

| Route | Description | Access |
| --- | --- | --- |
| `/` | Landing page | Public |
| `/login` | Login and registration | Public |
| `/dashboard` | Project statistics and overview | Authenticated |
| `/dashboard/projects` | Project management workspace | Authenticated |
| `/dashboard/ai` | AI assistant | Authenticated |

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth` | Register or sign in |
| DELETE | `/api/auth` | Sign out |
| GET | `/api/projects` | Retrieve owned projects |
| POST | `/api/projects` | Create a project |
| PATCH | `/api/projects/[id]` | Update an owned project |
| DELETE | `/api/projects/[id]` | Delete an owned project |
| POST | `/api/ai` | Generate AI responses |
| GET | `/auth/callback` | Exchange email confirmation code |

Protected APIs validate the active session. Invalid input and unauthorized requests receive appropriate HTTP error responses.

## Getting started

### Prerequisites

- Node.js 22 or newer and npm
- Git
- Supabase project
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Offical-Dhiraj/orbit-ai.git
cd orbit-ai
```

If the repository contains a nested `orbit-ai/` application folder, enter that folder too. Run all npm commands from the directory containing `package.json`.

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Create a project in the [Supabase dashboard](https://supabase.com/dashboard).
2. Open SQL Editor and run the complete `supabase/schema.sql` file.
3. Copy the project URL and publishable key.
4. Enable email/password authentication.
5. Under Authentication > URL Configuration, add `http://localhost:3000/auth/callback` as an allowed redirect URL.

The schema creates a `projects` table, a per-user `ai_quota` table, ownership policies and a quota function.

### 4. Configure Gemini

Create an API key in [Google AI Studio](https://aistudio.google.com/apikey) and choose a model supported by that API account.

### 5. Configure environment variables

Create a file named `.env.local` in the application directory. Use the following template and replace the placeholders with your own values.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
APP_URL=http://localhost:3000
```

The Gemini model above is configurable; use the model available to your API key. Keep `.env.local` out of Git. Never expose a Supabase secret/service-role key or Gemini API key in browser code.

### 6. Run the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 7. Build and run production locally

```bash
npm run build
npm start
```

## AI integration

The AI assistant sends recent conversation messages to `POST /api/ai`. The server authenticates the user, validates the messages, checks the quota and calls the Gemini REST API. The response is returned to the chat interface as plain text.

Example prompt:

> Create a 7-day development plan for a responsive Next.js dashboard, including API integration, testing and deployment.

The system prompt focuses the assistant on planning, summarization and software development. The current MVP uses dynamic non-streaming responses and stores the conversation in browser memory rather than permanently in the database.

## Security, accessibility and performance

- Supabase authentication and server-side authorization for private resources.
- Database-level Row Level Security and explicit project owner checks.
- Configured application origin check on state-changing requests.
- Zod validation of inputs, IDs and messages.
- Server-only Gemini key, authentication cookies and no raw HTML rendering of AI content.
- Per-user AI quota and request timeout to limit unnecessary AI requests.
- Responsive layouts, focused navigation, semantic controls and visible focus states.
- Next.js route-based rendering, production build optimization and lightweight interface assets.

## Testing and quality assurance

The repository includes unit, component and end-to-end test configurations.

```bash
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

To open the Playwright HTML report:

```bash
npx playwright show-report
```

| Test area | Coverage |
| --- | --- |
| Unit tests | Project statistics, search, filter, sorting and input validation |
| Component tests | Project form submission, validation and cancellation |
| End-to-end tests | Public pages, protected routes, anonymous API access, desktop/mobile and authenticated project CRUD |
| Manual integration | Login, real AI response, email confirmation, data isolation and deployed workflows |

Authenticated E2E tests require a dedicated confirmed test account. Set `E2E_EMAIL` and `E2E_PASSWORD` as environment variables without committing credentials.

See [Testing Report](docs/TESTING-REPORT.md) for the recorded test status and evidence. A configured test suite is not proof of a passing run; results should reflect actual local or CI output.

## CI/CD workflow

The included GitHub Actions workflow performs dependency installation, TypeScript checking, linting, Vitest tests, production build verification and Playwright tests. Render can deploy changes from the connected GitHub branch.

```mermaid
flowchart LR
    G[GitHub push] --> C[CI checks]
    C --> T[Tests and build]
    G --> R[Render deployment]
    R --> V[Live verification]
```

GitHub Actions discovers workflow files in `.github/workflows/` at the Git repository root. If the application is nested inside `orbit-ai/`, place the workflow at the repository root and configure the jobs' working directory and report paths accordingly.

CI and Render auto-deploy are independent unless deployment gating is configured. Review the CI results and deploy only after required checks pass.

## Deployment on Render

The live application is hosted at [https://orbit-ai-niam.onrender.com](https://orbit-ai-niam.onrender.com).

1. Create a Render Web Service and connect the GitHub repository.
2. Select the directory that contains the application's `package.json` as the root directory.
3. Use Node.js and set the build and start commands.

| Setting | Value |
| --- | --- |
| Runtime | Node.js |
| Build command | `npm install && npm run build` |
| Start command | `npm start` |
| Application URL | `https://orbit-ai-niam.onrender.com` |

4. Add all required environment variables from the local setup.
5. Set the production application origin:

```env
APP_URL=https://orbit-ai-niam.onrender.com
```

6. In Supabase Authentication > URL Configuration, update the Site URL and add the production callback to the allowed Redirect URLs:

```text
https://orbit-ai-niam.onrender.com
https://orbit-ai-niam.onrender.com/auth/callback
```

7. Deploy the latest commit and verify authentication, CRUD, AI responses and mobile layout on the live URL.

If an `Invalid origin` error appears, confirm that `APP_URL` matches the deployed HTTPS origin exactly, and that the updated origin helper and callback routes are in the deployed commit.

## AI-assisted development

ChatGPT was used to assist with project planning, architecture, initial code generation, reusable UI design, validation, debugging and test setup. The development process follows an iterative workflow: describe the requirement, generate or improve code, inspect the changes, test the behavior and fix issues.

See [AI Development Documentation](docs/AI-DEVELOPMENT.md) for implementation choices and suggested review prompts. Only actual tool usage and verified improvements should be reported as completed work.

## Project demonstration

A walkthrough should cover:

1. Landing page and account authentication.
2. Dashboard statistics and creation of a project.
3. Editing status, searching, filtering and deleting projects.
4. A live AI-generated project plan.
5. Responsive layout and application architecture.
6. GitHub repository, testing evidence and Render deployment.

See [Demo Script](docs/DEMO-SCRIPT.md).

## Current scope and future improvements

Orbit AI is a focused two-module SaaS MVP. It currently does not include subscription billing, team collaboration, persistent chat history or streamed AI responses. Future improvements include these features, stronger production monitoring, account recovery and server-side pagination for larger datasets.

## Author

**Dhiraj Kumar**  
GitHub: [Offical-Dhiraj](https://github.com/Offical-Dhiraj)

---

Orbit AI demonstrates the practical integration of modern frontend engineering, secure full-stack development and Generative AI in a responsive SaaS application.
