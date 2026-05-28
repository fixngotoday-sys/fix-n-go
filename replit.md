# FIX N GO Handyman Services

A modern local handyman and small home repair service landing page for FIX N GO, based in Rochester, Minnesota. Customers can browse services, learn how the process works, and contact Tony via call, text, or the built-in bilingual assistant.

## Run & Operate

- `pnpm --filter @workspace/fixngo run dev` — run the frontend (port assigned by workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4
- API: Express 5
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/fixngo/src/App.tsx` — entire frontend: TopBar, Navbar, Hero, HowItWorks, SmallJobsWelcome, Services, WhyChoose, RecentProjects, ServiceArea, Footer, Chatbot
- `artifacts/fixngo/src/index.css` — Tailwind v4 theme (blue-900 / green-500 brand palette)
- `artifacts/api-server/src/` — Express API server (health check only for now)

## Architecture decisions

- Single-file React app (all components in App.tsx) — landing page, no routing needed
- No backend: email via `mailto:`, SMS via `sms:`, all client-side
- Chatbot is fully local state — bilingual (EN/ES), linear lead-capture flow, no AI API
- Language locked on first message — stays consistent even through Spanglish, addresses, numbers
- No estimate calculator — service model is a paid on-site visit, not ecommerce

## Business Context

FIX N GO is a modern local handyman service run by Tony in Rochester, MN. The business focuses on:

- Small home repairs done right
- Fast response — same-day or next-day availability
- Professional, organized communication
- Clean, respectful work in customers' homes
- Helping busy homeowners and older customers

Tony personally reviews every request before confirming scheduling or final pricing. The business is intentionally focused on smaller jobs, local service, quick communication, and quality over volume.

Common services:
- Ceiling fans, light fixtures, faucet replacement
- TV mounting, drywall patches, flooring touch-ups
- Door hardware, furniture assembly, minor home repairs

## Service model

- On-site professional visit starts at $120
- Covers travel, evaluation, troubleshooting, and minor repair work
- If customer approves a larger repair, the visit fee may apply toward the total
- Materials not included — customer provides or Tony picks up (cost + 10–20% pickup fee)
- No automatic pricing promises — Tony evaluates and quotes in person

## Chatbot assistant — Max

- Named Max, introduced as "Hi, I'm Max with FIX N GO" (EN) / "Hola, soy Max de FIX N GO" (ES)
- Tone: calm, direct, helpful, efficient — modern service coordinator, not a corporate AI
- Bilingual: auto-detects English or Spanish on first message, locks language for full conversation
- Collects: service description → name + location → preferred callback time
- Encourages photos/videos via text to 956-771-3338
- Reassures customer Tony personally reviews each request
- Explains $120 visit naturally — not as a "fee to show up"
- Final step: SMS or email action buttons pre-filled with lead details
- Responses are short, easy to read — no filler phrases or excessive enthusiasm

## Assistant priorities (always follow)

- Responsiveness — reply feels immediate and human
- Clarity — no jargon, simple language
- Simplicity — reduce friction at every step
- Customer comfort — warm, trustworthy, local tone
- No exact automatic pricing — Tony quotes after seeing the job

## User preferences

- Phone: 956-771-3338
- Email: fixngotoday@gmail.com
- Contact: Tony
- Location: Rochester, MN
- Tone: calm, trustworthy, local, professional, human — never corporate

## Gotchas

- Email and SMS links use `mailto:` and `sms:` — open the device's native app
- No database — frontend-only landing page
- Spanish detection uses accent characters + common words; language locks after step 0

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
