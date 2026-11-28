# NEXORA AI

**A live showcase of AI solutions for business, built by [AI Studio](https://aistudio-saas.com).**
NEXORA is a demonstration brand, not a SaaS product: no subscriptions, no sign-ups, no payments.
Every part of the site is a real, working component that can be rebuilt around a client's own data and tools.
*Automate complexity. Scale exponentially.*

What the demo shows:

- **Nexora Core dashboard**: an interactive workflow (data ingestion, cognitive analysis, decision and forecasting, automated execution) with a Run Demo state machine and demonstration data
- **NEXORA AI Assistant**: a floating chat that streams answers from the OpenAI Responses API through a secure server route
- **Lead capture demo**: a qualification form with client and server validation, consent and a honeypot. Submissions are validated and then discarded; nothing is stored
- Solutions overview and detail pages, Privacy and Terms for a demo site

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Zod · OpenAI SDK.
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
| `NEXT_PUBLIC_SITE_URL` | Metadata | Public URL, e.g. `https://nexora.example.com`. Not a secret. |

### Behaviour when something is not configured

| Situation | Behaviour |
|---|---|
| No OpenAI key or model | `/api/chat` returns 503 and the chat shows *"AI assistant is not configured"*. No fake replies. |
| Wrong key / unknown model | Chat shows a configuration error. |

## Lead form in a client project

`src/app/api/leads/route.ts` validates the request exactly as a production endpoint would and then discards it. In a client build, saving (database or CRM) and notifications (email, Telegram, Slack) go where the route marks the integration point.

## Architecture

```
src/
  app/
    page.tsx                 landing page
    api/chat/route.ts        assistant endpoint (NDJSON stream)
    api/leads/route.ts       lead form demo (validate, then discard)
    demo, features, services, contact, privacy, terms
    opengraph-image.tsx, sitemap.ts, robots.ts
  components/
    hero/        Hero, Ribbons (SVG light ribbons), Starfield (canvas)
    dashboard/   WorkflowDashboard, WorkflowNode, MiniCharts, useWorkflowRun, demo-data
    chat/        ChatWidget
    sections/    Showcase, Features, Services, ContactSection, ConsultationForm
    layout/      Navbar, Footer
    ui/          Button, Badge, Field, Logo, OpenChatButton, PageHeader, SectionHeading, LegalPage
  config/        site.ts (brand, "built by" link), content.ts (solutions copy), assistant.ts
  lib/           env, openai, assistant-prompt, validation, rate-limit, http
```

### Key decisions

- **Secrets stay on the server.** `lib/env.ts` and `lib/openai.ts` import `server-only`, so a build fails if a client component imports them.
- **Assistant.** System prompt in `lib/assistant-prompt.ts`. Requests use `store: false` and `max_output_tokens: 600`. Limits: 1000 characters per message, 20 messages per conversation, 48 KB body. Replies stream as NDJSON (`delta` / `done` / `error`).
- **Rate limiting.** `lib/rate-limit.ts` is an in-memory fixed window (chat: 8/min and 120/day per IP; leads: 5 per 10 min). On Vercel memory is per instance; for strict limits swap it for Upstash Redis (`@upstash/ratelimit`). Call sites only use `rateLimit()`.
- **Lead form.** Validated twice (client for UX, Zod on the server), honeypot field, required consent. The demo never stores or logs submissions, and the UI says so.
- **Demo data.** Everything in the dashboard comes from `components/dashboard/demo-data.ts` and is labelled as demonstration data in the UI.
- **Honest demo.** A banner and the footer say the site is a demonstration by AI Studio; there is no login, pricing or checkout; the assistant sends real enquiries to aistudio-saas.com.
- **Accessibility and motion.** Skip link, visible focus, keyboard navigation, ARIA tabs/progress/live regions, and `prefers-reduced-motion` disables ribbon drift, star twinkle and long transitions.

## Before publishing

- Check the "built by" name and link in `src/config/site.ts`.
- Fill the bracketed placeholders in `/privacy` and `/terms`.
- Set `OPENAI_API_KEY`, `OPENAI_MODEL` and `NEXT_PUBLIC_SITE_URL` in the hosting provider.

## Deploying to Vercel

1. Import the GitHub repository in Vercel (framework preset: Next.js).
2. Add the environment variables above for **Production** (and Preview if needed).
3. Deploy. Then add a custom domain under **Settings → Domains**, e.g. a subdomain `nexora.<your-domain>`, and create the CNAME record shown by Vercel at your DNS provider (with Cloudflare, set the record to *DNS only*).
4. Set `NEXT_PUBLIC_SITE_URL` to the final URL and redeploy.
