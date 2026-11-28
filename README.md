# NEXORA AI

Marketing website for **NEXORA AI**, an AI automation studio for small and medium-sized businesses.
*Automate complexity. Scale exponentially.*

- Landing page with an animated hero and an interactive **Nexora Core** workflow dashboard (Run Demo)
- **NEXORA AI Assistant**: a floating chat that streams answers from the OpenAI Responses API through a server route
- **Consultation request** flow with server-side validation, stored in Supabase
- Features, Services, Pricing (no fixed prices), Contact, Privacy, Terms, Client portal placeholder

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Zod · OpenAI SDK · Supabase JS.
Fonts (Space Grotesk, DM Sans, OFL) are self-hosted in `src/app/fonts`, so there are no runtime requests to Google Fonts.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values, never commit this file
npm run dev                  # http://localhost:3000
```

Scripts: `npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## Environment variables

All variables are **server-only**. Do not prefix secrets with `NEXT_PUBLIC_`.

| Variable | Required for | Notes |
|---|---|---|
| `OPENAI_API_KEY` | AI assistant | From platform.openai.com |
| `OPENAI_MODEL` | AI assistant | Any current model that supports the Responses API. Check https://platform.openai.com/docs/models and pick one; the code never hard-codes a model name. |
| `SUPABASE_URL` | Lead storage | Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Lead storage | Service role key. Server-only, bypasses RLS. |
| `NEXT_PUBLIC_SITE_URL` | Metadata | Public URL, e.g. `https://nexora.example.com`. Not a secret. |

### Behaviour when something is not configured

| Situation | Behaviour |
|---|---|
| No OpenAI key or model | `/api/chat` returns 503 and the chat shows *"AI assistant is not configured"*. No fake replies. |
| Wrong key / unknown model | Chat shows a configuration error. |
| No Supabase, **development** | Leads are appended to `.data/leads.ndjson` (git-ignored) so the flow can be tested. |
| No Supabase, **production** | `/api/leads` returns 503 and the form says requests are not accepted online yet. It never claims a lead was saved. |

## Supabase setup

1. Create a project at supabase.com.
2. Open **SQL Editor** and run `supabase/migrations/001_leads.sql`.
   It creates `public.leads` with Row Level Security enabled and no public policies, so the anon key cannot read or write it.
3. Copy the project URL and service role key into `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
4. New requests appear in **Table Editor → leads**.

Email or CRM notifications can be added in `afterLeadSaved()` in `src/lib/leads.ts`.

## Architecture

```
src/
  app/
    page.tsx                 landing page
    api/chat/route.ts        assistant endpoint (NDJSON stream)
    api/leads/route.ts       consultation requests
    demo, features, services, contact, login, privacy, terms
    opengraph-image.tsx, sitemap.ts, robots.ts
  components/
    hero/        Hero, Ribbons (SVG light ribbons), Starfield (canvas)
    dashboard/   WorkflowDashboard, WorkflowNode, MiniCharts, useWorkflowRun, demo-data
    chat/        ChatWidget
    sections/    Features, Services, Pricing, ContactSection, ConsultationForm
    layout/      Navbar, Footer
    ui/          Button, Badge, Field, Logo, PageHeader, SectionHeading, LegalPage
  config/        site.ts (contact placeholders), content.ts (services copy), assistant.ts
  lib/           env, openai, assistant-prompt, validation, rate-limit, http, supabase, leads
supabase/migrations/001_leads.sql
```

### Key decisions

- **Secrets stay on the server.** `lib/env.ts`, `lib/openai.ts`, `lib/supabase.ts` import `server-only`, so a build fails if a client component imports them.
- **Assistant.** System prompt in `lib/assistant-prompt.ts`. Requests use `store: false` and `max_output_tokens: 600`. Limits: 1000 characters per message, 20 messages per conversation, 48 KB body. Replies stream as NDJSON (`delta` / `done` / `error`).
- **Rate limiting.** `lib/rate-limit.ts` is an in-memory fixed window (chat: 8/min and 120/day per IP; leads: 5 per 10 min). On Vercel memory is per instance; for strict limits swap it for Upstash Redis (`@upstash/ratelimit`). Call sites only use `rateLimit()`.
- **Leads.** Validated twice (client for UX, Zod on the server), honeypot field, required consent with timestamp. Logs contain error codes only, never personal data.
- **Demo data.** Everything in the dashboard comes from `components/dashboard/demo-data.ts` and is labelled as demonstration data in the UI.
- **No fake features.** Login is a "coming soon" page; Get Started leads to the consultation form; pricing has no invented numbers.
- **Accessibility and motion.** Skip link, visible focus, keyboard navigation, ARIA tabs/progress/live regions, and `prefers-reduced-motion` disables ribbon drift, star twinkle and long transitions.

## Before launch

- Replace placeholders in `src/config/site.ts` (email, optional phone, location, social links).
- Complete and legally review `/privacy` and `/terms` (bracketed placeholders).
- Set all environment variables in the hosting provider.

## Deploying to Vercel

1. Import the GitHub repository in Vercel (framework preset: Next.js).
2. Add the environment variables above for **Production** (and Preview if needed).
3. Deploy. Then add a custom domain under **Settings → Domains**, e.g. a subdomain `nexora.<your-domain>`, and create the CNAME record shown by Vercel at your DNS provider (with Cloudflare, set the record to *DNS only*).
4. Set `NEXT_PUBLIC_SITE_URL` to the final URL and redeploy.
