# NEXORA AI

Website for **NEXORA AI** (by [AI Studio](https://aistudio-saas.com)): AI development for small and medium-sized businesses.
*Automate complexity. Scale exponentially.*

The site presents six services. Each one has the problem it solves, the solution, how it works, who it is useful for, and a short MP4 video showing it in action:

1. AI Chatbot Development
2. AI Assistant Development
3. Business Process Automation
4. AI Integration
5. E-commerce AI Solutions
6. Custom AI Solutions

Also included: a contact form that delivers requests to Telegram, and the **NEXORA AI Assistant** chat, which streams answers from the OpenAI Responses API through a server route.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion, Lucide, Zod, OpenAI SDK.
Fonts (Space Grotesk, DM Sans, OFL) are self-hosted in `src/app/fonts`.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values, never commit this file
npm run dev                  # http://localhost:3000
```

Scripts: `npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## Environment variables (all server-only)

| Variable | Used for |
|---|---|
| `OPENAI_API_KEY` | AI assistant |
| `OPENAI_MODEL` | AI assistant. Copy a current model ID from https://platform.openai.com/docs/models; the code never hard-codes one. |
| `TELEGRAM_BOT_TOKEN` | Contact form delivery |
| `TELEGRAM_CHAT_ID` | Contact form delivery |
| `NEXT_PUBLIC_SITE_URL` | Public URL for metadata (not a secret) |

If something is missing, the site says so instead of pretending. Without OpenAI, the chat shows "AI assistant is not configured". Without Telegram, the form asks visitors to write on Telegram or by email.

### Telegram setup (about 3 minutes)

1. In Telegram, open **@BotFather**, send `/newbot` and follow the steps. Copy the token it gives you → `TELEGRAM_BOT_TOKEN`.
2. Open your new bot and send it any message (for example "hi").
3. In a browser, open `https://api.telegram.org/bot<TOKEN>/getUpdates` (with your token). Find `"chat":{"id":123456789` → that number is `TELEGRAM_CHAT_ID`.
4. Add both variables in Vercel → Settings → Environment Variables and redeploy.

Requests are sent as plain text, so nothing a visitor types is interpreted as markup. `/api/leads` returns success only after Telegram confirms delivery.

## Editing content

- Services, texts, "Useful for" lists, video paths: `src/config/services.ts`
- Contacts (email, Telegram username), name, description: `src/config/site.ts`
- Assistant knowledge and rules: `src/lib/assistant-prompt.ts`

## Videos

The six videos live in `public/videos` (MP4 plus JPG posters, 1280×720, about 0.4 MB each). They play muted and looped only while visible, and never autoplay for visitors who prefer reduced motion. A fullscreen button is available.

They are generated from code in `video-src/`: each scene is an HTML page with a deterministic timeline, rendered frame by frame in Chrome and encoded with ffmpeg.

```bash
pip install playwright           # needs Chrome and ffmpeg installed
cd video-src
python3 render.py scenes/chatbot.html ../public/videos/chatbot.mp4
```

Edit the captions or the scene inside `video-src/scenes/*.html` and re-render.

## Architecture

```
src/
  app/            page.tsx (home), privacy, terms, api/chat, api/leads, opengraph-image, sitemap, robots
  components/
    hero/         Hero, Ribbons (SVG light ribbons), Starfield (canvas)
    services/     ServiceNavigator, ServiceSection, ServiceVideo, DiscussButton
    sections/     Process, Contact, ContactForm
    chat/         ChatWidget
    layout/       Navbar, Footer
    ui/           Button, Badge, Field, Logo, PageHeader, SectionHeading, LegalPage
  config/         services.ts, site.ts, assistant.ts
  lib/            env, openai, assistant-prompt, telegram, validation, rate-limit, http
video-src/        video scenes and renderer
public/videos/    rendered MP4s and posters
```

Security: secrets are only read in `server-only` modules. Both APIs validate input with Zod, limit body size and rate-limit by IP (in memory; use Upstash Redis for strict limits on Vercel). Logs contain status codes only, never personal data. The lead form has a honeypot and requires consent.

## Deploying to Vercel

1. Import the GitHub repository in Vercel (preset: Next.js).
2. Add the environment variables above and deploy. Every push to `main` redeploys automatically.
3. Optional custom domain: Settings → Domains, e.g. `nexora.<your-domain>`, then add the CNAME record shown by Vercel at your DNS provider (with Cloudflare, set it to *DNS only*).
