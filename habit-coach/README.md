# Momentum — AI-Powered Habit Coach

A habit-building app with an AI coach that reviews your week and tells you what's actually working.

This repo is built in four phases. **Phase 1 is complete in this drop.**

| Phase | What it covers | Status |
|---|---|---|
| 1. App Shell & Onboarding | Layout, navigation, goal-setting flow | ✅ Done |
| 2. Habit Tracker Dashboard | Daily check-ins, streak tracking | ⏳ Next |
| 3. AI Weekly Insights | Claude API integration, personalized analysis | ⏳ Planned |
| 4. Polish & Portfolio Wrap-up | Visual polish, case-study writeup | ⏳ Planned |

## Project structure

```
habit-coach/
├── client/      React + Vite + Tailwind frontend
└── server/      Node + Express backend
```

Two separate apps so each can be deployed independently later (e.g. client on Vercel, server on Render/Fly).

## Running it locally

You'll need Node 18+ installed.

**Frontend**
```bash
cd client
npm install
npm run dev
```
Opens at `http://localhost:5173`.

**Backend** (optional for Phase 1 — the app works fine on localStorage alone, but the backend is wired up so Phase 3's AI endpoint has somewhere to live)
```bash
cd server
npm install
npm run dev
```
Runs at `http://localhost:4000`. The Vite dev server proxies `/api/*` to it automatically.

## What's actually working right now

- Full onboarding wizard: name → pick habits → set frequency per habit → reminder preference → summary
- Habits and profile persist to `localStorage`, and are also POSTed to the backend (`/api/profile`) if it's running — this is the seam Phase 2/3 will build on
- App shell with sidebar navigation, responsive down to mobile
- A placeholder dashboard showing your configured habits, with check-ins/streaks intentionally stubbed out ("Phase 2" banner) rather than faked

## Design notes

The signature visual element is a small filled-square **dot grid** — borrowed directly from bullet-journal habit trackers and GitHub-style contribution graphs, since that's the actual visual language of this domain. It shows up three ways:
- as the onboarding step progress indicator
- as an ambient background texture
- it'll become the literal daily check-in grid in Phase 2

Palette: warm paper background, ink text, an amber **"ember"** accent (the spark of a streak) and a moss **green** for completion — chosen specifically to avoid the generic "AI app" look (no cream+serif, no near-black+neon).

Type: Space Grotesk (headlines), Inter (UI text), IBM Plex Mono (numbers — streaks, dates, counts read better in a tabular mono face).

## Next steps (Phase 2 preview)

- Replace `DashboardPlaceholder` with real check-in UI (tap a habit card to mark it done today)
- Streak calculation logic (consecutive days, grace periods for non-daily habits)
- Persist check-ins to the backend instead of just profile data
- Calendar/heatmap view using the same `DotGrid` component
