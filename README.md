# AdNexus — Meta Ads Intelligence Platform

A full-stack SaaS platform for managing and analyzing Facebook/Meta ad data. Built with Next.js 14, Prisma, Neon Postgres, and NextAuth.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Auth | NextAuth.js (Meta OAuth + Demo mode) |
| ORM | Prisma |
| Database | Neon Postgres (serverless) |
| Deployment | Vercel |

---

## Quick Start (Demo Mode — No DB Required)

```bash
# 1. Clone and install
npm install

# 2. Copy env file
cp .env.example .env.local

# 3. Set demo mode (already true by default)
# NEXT_PUBLIC_DEMO_MODE=true

# 4. Generate Prisma client
npx prisma generate

# 5. Run dev server
npm run dev
```

Open http://localhost:3000 → Click "直接進入 Demo 模式"

---

## Deploy to Vercel (Demo Mode)

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial AdNexus commit"
# Create repo at github.com, then:
git remote add origin https://github.com/YOUR_USER/adnexus.git
git push -u origin main
```

### Step 2 — Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"** → select your repo
3. Framework preset: **Next.js** (auto-detected)
4. Add these **Environment Variables**:

```
NEXTAUTH_SECRET        = <run: openssl rand -base64 32>
NEXTAUTH_URL           = https://your-app.vercel.app
NEXT_PUBLIC_DEMO_MODE  = true
```

5. Click **Deploy** → Live in ~90 seconds ✅

---

## Enable Real Database (Neon Postgres)

### Step 1 — Create Neon project

1. Go to [neon.tech](https://neon.tech) → **New Project**
2. Copy the **Connection String** (pooled) and **Direct URL**

### Step 2 — Add to Vercel env vars

```
DATABASE_URL   = postgresql://user:pass@ep-xxx-pooler.neon.tech/adnexus?sslmode=require
DIRECT_URL     = postgresql://user:pass@ep-xxx.neon.tech/adnexus?sslmode=require
```

### Step 3 — Run migrations

```bash
# Locally with your .env.local pointing to Neon:
npx prisma db push
npx prisma generate
```

---

## Enable Real Meta OAuth

### Step 1 — Create Meta App

1. Go to [developers.facebook.com](https://developers.facebook.com/apps) → **Create App**
2. Choose **Business** type
3. Add product: **Facebook Login**
4. Add Valid OAuth Redirect URIs:
   - `http://localhost:3000/api/auth/callback/facebook` (dev)
   - `https://your-app.vercel.app/api/auth/callback/facebook` (prod)

### Step 2 — Required Permissions

In App Review, request:
- `ads_read`
- `ads_management`
- `business_management`
- `read_insights`

### Step 3 — Add env vars

```
FACEBOOK_CLIENT_ID      = your_app_id
FACEBOOK_CLIENT_SECRET  = your_app_secret
NEXT_PUBLIC_DEMO_MODE   = false
```

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth handler
│   │   ├── accounts/             # GET /api/accounts
│   │   ├── campaigns/            # GET /api/campaigns
│   │   ├── ads/                  # GET /api/ads
│   │   ├── insights/             # GET /api/insights
│   │   └── sync/                 # POST /api/sync
│   ├── login/                    # Login page
│   ├── onboarding/               # Onboarding flow
│   ├── dashboard/                # Main dashboard
│   ├── accounts/                 # Ad accounts management
│   ├── campaign-analysis/        # Campaign analytics
│   ├── ads-explorer/             # Ad-level data table
│   ├── sync-center/              # Sync management
│   └── settings/                 # User & org settings
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── AppLayout.tsx
│   ├── dashboard/
│   │   ├── KpiCard.tsx
│   │   ├── AiInsights.tsx
│   │   └── CampaignTable.tsx
│   └── charts/
│       ├── TrendChart.tsx
│       └── PlacementRoasChart.tsx
├── lib/
│   ├── prisma.ts                 # Prisma singleton
│   ├── mock-data.ts              # Demo data
│   └── utils.ts                 # Helper functions
└── app/globals.css               # Tailwind + custom styles
```

---

## Data Model

The full Prisma schema covers:

- `User` + `Organization` + role-based access
- `MetaConnection` — stores OAuth tokens per org
- `AdAccount` — linked to Meta connection
- `Campaign` / `AdSet` / `Ad` — hierarchy
- `AdInsightDaily` — daily metrics with full breakdown dimensions
- `SyncLog` — audit trail for all sync operations

---

## Roadmap

- [ ] Real Meta Marketing API integration
- [ ] Scheduled auto-sync (Vercel Cron)
- [ ] Multi-account comparison view
- [ ] Saved reports & scheduled email
- [ ] Anomaly detection alerts
- [ ] KPI goal tracking
- [ ] Export to PDF
- [ ] Webhook notifications
- [ ] REST API for external access
