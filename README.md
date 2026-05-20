# Grownet Finance

A production-ready, mobile-first digital lending platform built with Next.js 16 App Router, TypeScript, and Tailwind CSS v4.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-latest-pink?logo=framer)](https://www.framer.com/motion)

## 🌐 Live Website

[grownetfinance.com](https://grownetfinance.com)

---

## ✨ Features

### User-Facing
- **Hero Slider** — animated slides with trust badge strip and integrated eligibility checker widget
- **Quick Eligibility Checker** — 3-field instant pre-qualification (no credit impact)
- **4-Step Loan Application** (`/apply`) — type → income → amount+EMI preview → personal info
  - localStorage save/resume across sessions
  - Real-time validation per step
  - Live EMI preview as user types
  - Redirects to LOS portal on submit
- **EMI Calculator** (`/financial-tools/emi-calculator`) — range sliders, live breakdown, full amortization schedule, share link
- **Split Login** — Customer (→ LOS) + Partner portal (`/login/partner`)
- **Testimonials Carousel** — auto-play, keyboard accessible
- **Pricing Comparison Table** — mobile card layout, desktop table
- **FAQ Accordion** — ARIA accessible, keyboard navigable
- **Floating CTA** — Apply Now / WhatsApp / Call cluster with spring animations

### Technical
- **WCAG 2.1 AA** — focus styles, 44px+ touch targets, prefers-reduced-motion
- **iOS/Android optimized** — `font-size: 16px` on inputs (prevents zoom), `inputMode`, safe-area insets
- **Full SEO** — JSON-LD (FinancialService + LoanOrCredit schemas), Open Graph, Twitter cards, canonical URL, `robots: index/follow`
- **GA4 Analytics** — event tracking for all major user interactions
- **Breadcrumb navigation** — auto-generates from route path

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (SEO metadata, JSON-LD)
│   ├── page.tsx                # Homepage (8 sections)
│   ├── apply/                  # 4-step loan application
│   ├── login/partner/          # Partner portal login
│   ├── financial-tools/
│   │   └── emi-calculator/     # Full EMI calculator
│   └── services/               # Individual loan product pages
├── components/
│   ├── Header.tsx              # Sticky nav + login dropdown + Apply CTA
│   ├── HeroSlider.tsx          # Animated hero with eligibility widget
│   ├── EligibilityChecker.tsx  # 3-field quick eligibility form
│   ├── StepIndicator.tsx       # Animated multi-step progress bar
│   ├── TestimonialsCarousel.tsx
│   ├── PricingTable.tsx        # Mobile cards / desktop table
│   ├── FAQAccordion.tsx
│   ├── FloatingCTA.tsx         # Floating contact cluster
│   ├── Breadcrumb.tsx          # Auto breadcrumb from pathname
│   └── Footer.tsx
└── lib/
    └── analytics.ts            # GA4 event tracking helpers
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/coderharshe/grownet-finance.git
cd grownet-finance

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🔧 Environment Variables

Create a `.env.local` file for local development:

```env
# Google Analytics 4 Measurement ID
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# LOS Portal URL (override for staging)
NEXT_PUBLIC_LOS_URL=https://los.grownetfinance.com
```

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Poppins + Cantora One (Google Fonts) |
| Analytics | GA4 (custom events) |

---

## 🏗️ Deployment

### Vercel (Recommended)

1. Push to GitHub (already done)
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click Deploy

### Netlify / Other

```bash
npm run build
# Serve the .next folder with a Node.js server
npm start
```

---

## 📄 License

Proprietary — © 2025 Grownet Finance. All rights reserved.
