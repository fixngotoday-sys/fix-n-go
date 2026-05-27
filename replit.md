# FIX N GO Handyman Services

A landing page and estimate calculator for FIX N GO, a small home repair service based in Rochester, MN. Customers can select services, get an instant estimate range, and contact Tony via email or SMS.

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

- `artifacts/fixngo/src/App.tsx` — entire frontend: TopBar, Navbar, Hero, InfoCards, Estimator, Footer, Chatbot
- `artifacts/fixngo/src/index.css` — Tailwind v4 theme (blue-900 / green-500 brand palette)
- `artifacts/api-server/src/` — Express API server (health check only for now)

## Architecture decisions

- Single-file React app (all components in App.tsx) — app is a landing page, no routing needed
- No backend needed: email via `mailto:` link, SMS via `sms:` link, all client-side
- Chatbot is fully local state — no AI API, just a linear conversation flow collecting lead info
- Estimate calculator uses client-side state — no persistence needed

## Product

FIX N GO is a handyman service run by Tony in Rochester, MN. The site lets homeowners:
- Learn about pricing (minimum $120 service call)
- Select services and get an instant estimate range
- Send the estimate to Tony via email or SMS
- Chat with a virtual assistant that collects lead info

## User preferences

- Phone: 956-771-3338
- Email: allmedia2@gmail.com
- Contact: Tony
- Location: Rochester, MN

## Gotchas

- Email and SMS links use `mailto:` and `sms:` — they open the device's native app
- No database provisioned — this is a frontend-only landing page

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
