# Walkin — Claude Code Instructions
> Read this before starting. Follow the phases in order.

---

## What this project is
Walkin is a social e-commerce platform where brands own their space and users earn access through healthy behavior (steps, sleep, hydration). Built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

---

## Phase 1 — Setup & Deploy (Day 1)

### Step 1: Install tools
Run these one by one in your terminal:

```bash
# Install Homebrew (Mac package manager)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Install Claude Code
npm install -g @anthropic-ai/claude-code

# Verify installs
node --version
claude --version
```

### Step 2: Set up GitHub
1. Go to github.com → Sign up for free account
2. Create a new repository called `walkin`
3. Keep it private for now

### Step 3: Set up Vercel
1. Go to vercel.com → Sign up with your GitHub account
2. This connects automatically — nothing else needed yet

### Step 4: Set up Supabase
1. Go to supabase.com → Sign up for free account
2. Create a new project called `walkin`
3. Choose region: Middle East (or closest available)
4. Save your project URL and anon key — you'll need these

### Step 5: Unzip and open the project
```bash
# Unzip the codebase
unzip walkin-codebase.zip -d ~/Desktop/walkin

# Open in Claude Code
cd ~/Desktop/walkin
claude
```

---

## Phase 2 — First Claude Code Prompt (Deploy)

Once Claude Code is running, paste this exact prompt:

```
I have a Next.js 14 app called Walkin already built. 
Here's what I need you to do in sequence:

1. Install all dependencies with: npm install
2. Push the code to my GitHub repo at: [YOUR GITHUB REPO URL]
3. Deploy to Vercel — connect the GitHub repo and deploy
4. Make sure it builds without errors
5. Give me the live URL when done

The app is a social e-commerce platform. Don't change any 
existing code yet — just get it live first.
```

---

## Phase 3 — Second Claude Code Prompt (Database)

After the app is live, paste this:

```
Now I want to connect a real Supabase database. Here's what I need:

1. Create a .env.local file with my Supabase credentials:
   NEXT_PUBLIC_SUPABASE_URL=[YOUR SUPABASE URL]
   NEXT_PUBLIC_SUPABASE_ANON_KEY=[YOUR SUPABASE ANON KEY]

2. Create the database schema in Supabase based on the 
   types defined in types/index.ts. I need these tables:
   - users
   - brands  
   - posts
   - drops
   - challenges
   - plugins
   - activity_log
   - follows (user follows brand)
   - credits_log

3. Add Row Level Security policies so users can only 
   read/write their own data

4. Replace the mock data in lib/data.ts with real 
   Supabase queries using the client in lib/supabase.ts

5. Add basic auth — email/password signup and login pages

6. Redeploy to Vercel with the new environment variables
```

---

## Phase 4 — Third Claude Code Prompt (Brand Dashboard)

After database is connected, paste this:

```
Now build the brand dashboard. This is a separate section 
of the app at /dashboard — only accessible to brand accounts.

Brand dashboard needs:
1. Login page for brands at /dashboard/login
2. Overview page — follower count, active drops, challenge completions, ranking
3. Post creator — brands can write posts with a title, body, emoji, and product chip
4. Drop builder — create a drop with: name, description, price, credits price, unlock condition (steps or credits required), timer
5. Challenge builder — create a challenge with: title, description, days required, reward credits, optional plugin unlock
6. Analytics page — engagement rate, conversion rate, top performing posts
7. Brand settings — name, category, bio, visual theme color

All pages should match the existing app design — dark theme, 
Georgia serif headings, DM Sans body, same color palette.

Use Supabase for all data. Brands should only see their own data.
```

---

## Phase 5 — Health Integration

After dashboard is done:

```
Add Apple Health integration for iOS users:

1. Create an API route at /api/health/sync that accepts 
   step count and other health metrics
2. The route should calculate credits based on:
   - Steps: 1000 steps = 30 credits
   - Sleep goal hit: 50 credits
   - Workout logged: 100 credits
3. Update the user's credits in Supabase
4. Create a /api/health/devices endpoint to list 
   connected devices
5. Add a "Sync Health Data" button on the profile page 
   that calls the sync endpoint

Note: Full Apple HealthKit native integration requires 
an iOS app. For now, build the API layer so it's ready 
when we go native.
```

---

## Key files to know

| File | What it does |
|---|---|
| `app/page.tsx` | Main feed screen |
| `app/brands/[id]/page.tsx` | Brand world page |
| `app/drops/page.tsx` | Drops screen |
| `app/profile/page.tsx` | User profile & credits |
| `components/PostCard.tsx` | Feed post component |
| `components/DropCard.tsx` | Drop item component |
| `lib/data.ts` | All mock data + credits engine |
| `lib/supabase.ts` | Database client |
| `types/index.ts` | All TypeScript types |

---

## If something breaks

Tell Claude Code:
```
Something broke. Here's the error: [paste error]
Fix it and make sure the app still builds and deploys correctly.
```

---

## The vision reminder
Walkin is a platform where brands own their world and users earn access through how they live. Every decision should serve that — not complicate it.

