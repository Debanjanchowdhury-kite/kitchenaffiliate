# DesiKitchen — Indian Kitchen Affiliate Review Site

A production-ready Next.js affiliate review website for Indian kitchen appliances. Built for Amazon.in Associates.

## 🚀 Quick Start (Deploy to Vercel in 5 Minutes)

### Step 1: Update Your Settings

Open `lib/affiliate.ts` and update:

```typescript
export const SITE_CONFIG = {
  name: "YourSiteName",           // ← Your site name
  url: "https://www.yoursite.in", // ← Your domain
  amazonTag: "yourtag-21",        // ← Your Amazon Associates tag (India)
  // ...
};
```

### Step 2: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **"New Project"** → Import your GitHub repo
3. Click **"Deploy"** (no config needed — Vercel auto-detects Next.js)
4. Your site is live in ~60 seconds at `yourproject.vercel.app`

### Step 4: Add Your Custom Domain

1. In Vercel: Project → Settings → Domains
2. Add your domain (e.g. `desikitchen.in`)
3. Copy the DNS records Vercel gives you
4. Add them in your domain registrar (GoDaddy / BigRock / Namecheap)
5. Done — usually propagates in 15–30 minutes

---

## 📁 Project Structure

```
desi-kitchen/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, header, footer)
│   ├── page.tsx            # Homepage
│   ├── category/[slug]/    # Category pages (auto-generated per category)
│   ├── review/[slug]/      # Product review pages
│   ├── blog/               # Buying guides index + posts
│   ├── sitemap.ts          # Auto-generated sitemap
│   └── robots.ts           # Robots.txt
├── components/
│   ├── layout/             # Header, Footer
│   ├── ui/                 # ProductCard, RatingStars, Badge
│   ├── affiliate/          # ComparisonTable, AffiliateButton
│   ├── content/            # FAQAccordion, ProConBox, VerdictBox
│   └── seo/                # JSON-LD structured data
├── content/
│   ├── reviews/            # ← Add your review MDX files here
│   └── blog/               # ← Add your buying guide MDX files here
├── data/
│   └── categories.ts       # Site categories config
├── lib/
│   ├── affiliate.ts        # ← EDIT THIS: your site config & Amazon tag
│   ├── content.ts          # MDX file loader
│   └── utils.ts            # Helper functions
└── types/
    └── index.ts            # TypeScript types
```

---

## ✍️ How to Add a New Review

Create a file in `content/reviews/your-slug.mdx`:

```mdx
---
title: "Best Pressure Cooker in India 2026"
description: "Hawkins vs Prestige vs Pigeon — we settle the debate."
category: "Pressure Cooker"
slug: "best-pressure-cooker-india"
date: "2026-06-01"
author: "DesiKitchen Team"
winner: "hawkins-contura"
keywords:
  - best pressure cooker india
  - hawkins vs prestige
products:
  - id: "hawkins-contura"
    name: "Hawkins Contura Black XT 5L"
    brand: "Hawkins"
    asin: "B07F8FQS7V"          # ← Amazon.in ASIN
    category: "Pressure Cooker"
    price: 3495
    rating: 4.7
    badge: "Best Overall"
    pros:
      - "Hard anodised base lasts decades"
      - "Works on gas + induction"
    cons:
      - "Heavier than aluminium models"
    verdict: "The benchmark for quality pressure cookers in India."
---

## Our Verdict

...your review content here...
```

That's it. The page auto-generates at `/review/best-pressure-cooker-india`.

---

## 🔗 How to Find Amazon ASINs

1. Go to Amazon.in and find the product
2. Look at the URL: `amazon.in/dp/**B07F8FQS7V**/`
3. That bold part is the ASIN
4. Your affiliate link = `amazon.in/dp/ASIN?tag=yourtag-21`

---

## 🎨 Customizing the Design

Colors are defined in `tailwind.config.ts`. The theme uses:
- `terracotta` — primary accent (buttons, links, badges)
- `saffron` — secondary accent (CTA buttons, ratings)
- `bark` — text and dark backgrounds
- `cream` — page background and cards

Change these to match your brand by editing the color values.

---

## 📊 SEO Features Built In

- ✅ Dynamic `<title>` and `<meta description>` per page
- ✅ Open Graph + Twitter Card tags
- ✅ JSON-LD structured data (Article, Product, FAQPage, WebSite)
- ✅ Auto-generated sitemap.xml
- ✅ robots.txt
- ✅ Semantic HTML structure
- ✅ Affiliate link `rel="noopener noreferrer sponsored"` (required by Google)
- ✅ Affiliate disclosure on every review page

---

## 💰 Affiliate Configuration

Edit `lib/affiliate.ts`:

```typescript
// Your Amazon Associates India tag
amazonTag: "yourtag-21",

// Build a link: automatically adds your tag
export function amazonLink(asin: string): string {
  return `https://www.amazon.in/dp/${asin}?tag=${SITE_CONFIG.amazonTag}`;
}
```

Change `amazonTag` once and every link on the site updates automatically.

---

## 🛠️ Development

```bash
npm install
npm run dev     # Start at http://localhost:3000
npm run build   # Build for production
npm run start   # Preview production build
```

---

## 📝 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Content:** MDX (local files — no CMS needed)
- **Fonts:** Fraunces (display) + Outfit (body) via next/font/google
- **Deployment:** Vercel (recommended) or any Node.js host
- **Affiliate:** Amazon.in Associates

---

## License

MIT — free to use and modify for your affiliate site.
