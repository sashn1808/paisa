# Paisa — Apna Paisa, Apni Zindagi

A beautiful, Indian-first personal finance web app built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

Includes advice baked in from **Ramit Sethi, Dave Ramsey, Warren Buffett, Suze Orman, and Morgan Housel** — all wired to your live numbers.

---

## Features

| Tab | What it does |
|-----|-------------|
| **Expenses** | Drag-to-adjust category cards, live donut chart, health score ring, SIP projections, ideal vs. yours comparison |
| **EMI Calculator** | 6 loan types, sliders for amount/rate/tenure, affordability check against your income, balance curve chart |
| **Debt Tracker** | Add debts, track progress, get Ramsey Snowball + Avalanche recommendations |
| **Goal Planner** | 8 goal types, SIP-powered timeline calculator, multi-goal chart |
| **Gurus** | All 5 advisors with advice wired to your actual rupee numbers |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## Deploy to Vercel (Recommended — Free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts — that's it. Live in 60 seconds.
```

Or go to [vercel.com](https://vercel.com), import your GitHub repo, and click Deploy.

---

## Deploy to Netlify

```bash
npm run build
# Upload the .next folder to Netlify, or connect your GitHub repo.
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, providers, metadata
│   ├── page.tsx            # Main page — header, tabs, stats strip
│   └── globals.css         # Tailwind + Google Fonts
├── components/
│   ├── ui/
│   │   ├── primitives.tsx  # Shared UI — Field, Button, EmptyState etc.
│   │   └── ScoreRing.tsx   # Animated SVG health score ring
│   └── tabs/
│       ├── ExpensesTab.tsx  # Expense tracker
│       ├── EMITab.tsx       # EMI calculator
│       ├── DebtTab.tsx      # Debt tracker
│       ├── GoalsTab.tsx     # Goal planner
│       └── GurusTab.tsx     # Guru advice panel
├── hooks/
│   └── useAppStore.tsx     # Global React context — income, pcts, debts, goals
└── lib/
    ├── constants.ts        # Categories, guru metadata, loan/goal defaults
    ├── utils.ts            # fmt, fmtL, compound, calcEMI, healthScore
    └── cn.ts               # Tailwind class merge utility
```

---

## Customisation

### Change default income
In `src/hooks/useAppStore.tsx`, change `useState(75000)`.

### Add a new expense category
In `src/lib/constants.ts`, add an entry to `CATS`. The UI builds dynamically from this array.

### Change colour scheme
All colours are defined in `tailwind.config.js` and as hex values in `src/lib/constants.ts`.

### Add a new goal type
Add to `GOAL_DEFAULTS`, `GOAL_COLORS`, and `GOAL_ICONS` in `src/lib/constants.ts`, and add the button in `GoalsTab.tsx`.

---

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **Chart.js + react-chartjs-2** — Donut, line, pie charts
- **React Context** — Lightweight global state (no Redux needed)
- **Google Fonts** — Playfair Display + DM Sans

---

## Disclaimer

This app is for educational and planning purposes only. It does not constitute financial advice. Always consult a SEBI-registered financial advisor before making investment decisions.
