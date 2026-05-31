# Walkin.
> Earn your way in. Social commerce powered by real life.

## What this is
A Next.js web app. Mobile-first. Deployable to Vercel in minutes.

## Stack
- **Next.js 14** — framework
- **TypeScript** — type safety
- **Tailwind CSS** — styling
- **Supabase** — database + auth (plug in when ready)

## Structure
```
app/              — screens (feed, drops, brands, profile)
components/       — reusable UI (PostCard, DropCard, Nav)
lib/data.ts       — mock data + credits engine
lib/supabase.ts   — database client (connect when ready)
types/index.ts    — all TypeScript types
```

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel (free)
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → import repo
3. Deploy — done. Live in 2 minutes.

## Connect Supabase
1. Create free project at supabase.com
2. Copy .env.local.example to .env.local
3. Add your Supabase URL and anon key
4. Replace mock data calls in pages with supabase queries from lib/supabase.ts

## Hand to Claude Code
Open this folder in Claude Code and say:
"Deploy this to Vercel, connect Supabase, and add Apple Health integration"
