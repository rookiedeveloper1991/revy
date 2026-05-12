# Revy — Setup Guide

## Prerequisites
Install Node.js (v18+): https://nodejs.org

## 1. Install dependencies
```bash
cd revme-ai
npm install
```

## 2. Configure environment
```bash
cp .env.local.example .env.local
```
Edit `.env.local`:
- `ANTHROPIC_API_KEY` — get from https://console.anthropic.com
- `NEXT_PUBLIC_APP_URL` — keep as `http://localhost:3000` for local dev
- `DATABASE_URL` — leave as-is (SQLite, auto-created)

## 3. Set up the database
```bash
npm run db:push
npm run db:generate
```

## 4. Run the app
```bash
npm run dev
```
Open http://localhost:3000

---

## How to use

1. **Dashboard** (http://localhost:3000) — see all businesses
2. **Add Business** → enter name, type, and your Google Review URL
3. A **QR code** is generated instantly — print it or put it on a tablet/receipt
4. Customers scan → rate → pick keywords → get AI-written review → post to Google

## Getting your Google Review URL
1. Go to Google Maps, search your business
2. Click "Get more reviews" in your Business Profile
3. Copy the short link (looks like `https://g.page/r/...`)

## Deploying to production
```bash
# Deploy to Vercel (free tier works)
npx vercel
# Set environment variables in Vercel dashboard
# Change DATABASE_URL to a real Postgres URL for production
```
