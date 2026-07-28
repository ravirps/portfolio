# Ravi Pratap Singh — Developer Portfolio

Personal portfolio and live demos for **Ravi Pratap Singh**, Software Engineer (SDE 2) specializing in React/TypeScript.

**Live site:** run locally (see below) or deploy from this repo  
**LinkedIn:** [ravi-singh-iitbhu](https://www.linkedin.com/in/ravi-singh-iitbhu/)  
**Location:** Bangalore, India · **Education:** IIT (BHU) Varanasi

---

## What this project is

A **Next.js 15** portfolio that doubles as a showcase of production-style frontend work:

| Route | Purpose |
|-------|---------|
| `/` | Portfolio — hero, about, experience, skills, projects, contact |
| `/gmail-organizer` | Full-stack demo: AI-assisted Gmail labeling wizard |
| `/kanban` | Full-stack demo: drag-and-drop board with Server Actions |
| `/resume` | Resume view / download |

Interviewers can skim the homepage for background, then open the demos to see real app patterns (auth, optimistic UI, TypeScript, Server Actions).

---

## Featured demos

### Gmail Smart Organizer (`/gmail-organizer`)
Wizard-based email organizer with Google OAuth (NextAuth v5), custom categories, date-range filtering, and real-time processing against the Gmail API (via a Node backend). Shows multi-step UX, auth flows, and client-side state orchestration with custom hooks.

### Interactive Kanban Board (`/kanban`)
Kanban with `@dnd-kit`, React 19 `useOptimistic`, type-safe Server Actions, and shadcn/ui. Prisma schema is ready for PostgreSQL; persistence can use localStorage in demo mode.

---

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19
- **Language:** TypeScript + JavaScript
- **UI:** Tailwind CSS, shadcn/ui (Radix), next-themes (dark mode)
- **Auth:** NextAuth v5 (Google OAuth for Gmail Organizer)
- **Data:** Prisma (PostgreSQL), Server Actions, localStorage fallback for Kanban
- **Other:** EmailJS / Nodemailer (contact), Docker, Lottie animations

---

## Architecture (quick notes)

- **App Router** with route-level layouts and dynamic imports on the homepage for faster first paint
- **Demo apps** live under `app/` as self-contained feature folders (`gmail-organizer/`, `kanban/`)
- **Portfolio content** is data-driven from `utils/data/` (experience, skills, projects, education)
- **Auth middleware** wires NextAuth for protected flows; Gmail scopes used only for the organizer

---

## Run locally

```bash
# Install
yarn install   # or npm install

# Env (copy and fill)
cp env.local.example .env.local
# Optional: also see .env.example for contact / analytics vars

# Dev server (port 8800)
yarn dev
# → http://localhost:8800
```

**Useful env vars**

| Variable | Used for |
|----------|----------|
| `NEXTAUTH_URL` / `NEXTAUTH_SECRET` | Auth |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Gmail Organizer OAuth |
| `NEXT_PUBLIC_BACKEND_URL` | Gmail processing API |
| `DATABASE_URL` | Prisma / Kanban (when using Postgres) |

Docker: `docker-compose.yml` includes `dev` and `prod` services.

---

## Project layout

```
app/
  page.js                 # Portfolio homepage
  gmail-organizer/        # Gmail demo (hooks, steps, API client)
  kanban/                 # Kanban demo (board, Server Actions)
  biodata/                # Protected biodata UI
  api/                    # Contact + NextAuth routes
utils/data/               # Experience, skills, projects, education
components/ui/            # Shared shadcn components
prisma/                   # Task schema for Kanban
```

---

## About the author (for interviewers)

- **Role:** SDE 2 at AiDash (enterprise SaaS, vegetation management for 100+ B2B clients)
- **Focus:** React, TypeScript, geospatial UIs (Mapbox), Server-Driven UI, performance
- **Highlights:** SDUI framework, multitenant platforms, AG-Grid at scale, Cypress/Jest quality bar

This repo is meant to show how I structure modern React apps — not just static resume content.
