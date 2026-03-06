# Vredz Health Hub

Your personal health, fitness & nutrition tracker. Built with Next.js, Tailwind CSS, and localStorage.

## Features

- **Dashboard** — Daily macro rings, workout preview, supplement reminders
- **Meal Tracker** — Log meals from the Dubai food database, custom entries, AI suggestions
- **Workout Tracker** — 6-day split (back/knee safe), log sets & reps, mark complete
- **Habits** — Water tracker, vaping log with weekly trend, supplement checklist, sleep log
- **Progress** — Weight & waist charts, mood/energy logging, history
- **Plan & Guide** — Full workout plan, meal ideas, supplement guide

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Click Deploy (no build config needed)

### Enable AI Meal Suggestions (optional)

In Vercel → Project Settings → Environment Variables, add:

```
ANTHROPIC_API_KEY = your_api_key_here
```

Get your key at [console.anthropic.com](https://console.anthropic.com).

## Data Storage

All data is stored in your browser's localStorage. It persists on the same device/browser.
No accounts, no servers, fully private.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Recharts (progress charts)
- Lucide React (icons)
- Anthropic Claude API (AI suggestions, optional)
