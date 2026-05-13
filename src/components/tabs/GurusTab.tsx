'use client'
import { useApp } from '@/hooks/useAppStore'
import { GURU_META } from '@/lib/constants'
import { fmt, fmtL, compound, scoreLabel } from '@/lib/utils'
import { SectionEyebrow } from '@/components/ui/primitives'

export function GurusTab() {
  const { income, pcts, totalPct, savingsPct, healthScore } = useApp()
  const savAmt = Math.round(income * savingsPct / 100)
  const fixedPct = (pcts.rent ?? 0) + (pcts.food ?? 0) + (pcts.transport ?? 0) + (pcts.bills ?? 0)

  const gurus = [
    {
      g: GURU_META[0],
      title: 'Ramit Sethi — Conscious Spending Plan',
      tips: [
        `Your 4 buckets right now: Fixed costs ${fixedPct}% · Investments ~10% · Savings ~5% · Guilt-free ${(pcts.dining ?? 0) + (pcts.shopping ?? 0)}%.`,
        `Ramit's targets: Fixed 50–60% · Investments 10% · Savings 5–10% · Guilt-free 20–30%. ${fixedPct > 60 ? `Your fixed costs are over the 60% ceiling — rent/EMI is the culprit.` : fixedPct < 50 ? `Fixed costs are healthy. You have room for more investing.` : `Fixed costs are within range.`}`,
        `Set up an auto-SIP for ₹${Math.round(income * 0.10).toLocaleString('en-IN')} the moment salary hits — before you can spend it. Spend the rest guilt-free.`,
        `"A $5 coffee won't ruin you. A 70% expense ratio will." Your health score is ${healthScore}/100 — ${scoreLabel(healthScore)}.`,
      ],
    },
    {
      g: GURU_META[1],
      title: 'Dave Ramsey — 7 Baby Steps',
      tips: [
        `Step 1: Save ₹10,000 starter emergency fund immediately — before anything else.`,
        `Step 2: Debt snowball — list all debts smallest to largest, attack the smallest with every extra rupee.`,
        `Step 3: Build 3–6 months of expenses — ₹${Math.round(income * totalPct / 100 * 5).toLocaleString('en-IN')} at your current spending level.`,
        `Step 4: Invest 15% of income = ₹${Math.round(income * 0.15).toLocaleString('en-IN')}/month in PPF + ELSS + NPS.`,
        totalPct > 70
          ? `You're spending ${totalPct}% of income — Ramsey calls this "no margin." Freeze dining and shopping for 60 days. That alone frees ₹${Math.round(income * ((pcts.dining ?? 0) + (pcts.shopping ?? 0)) / 100).toLocaleString('en-IN')}/month.`
          : `Good control at ${totalPct}% expenses. Keep the intensity — channel surplus into debt or investments.`,
      ],
    },
    {
      g: GURU_META[2],
      title: 'Warren Buffett — The cost of waiting',
      tips: [
        `${fmt(savAmt)}/month invested today becomes ${fmtL(compound(savAmt, 0.12, 20))} in 20 years at 12% p.a.`,
        `Wait just 5 years to start? You'd have only ${fmtL(compound(savAmt, 0.12, 15))} — a difference of ${fmtL(compound(savAmt, 0.12, 20) - compound(savAmt, 0.12, 15))} gone forever.`,
        `"Rule 1: Never lose money. Rule 2: Never forget Rule 1." Put your SIP in a Nifty 50 index fund — direct plan, low cost, hold forever.`,
        `"Our favourite holding period is forever." Don't time the market. Don't panic-sell during corrections. Time does the heavy lifting.`,
      ],
    },
    {
      g: GURU_META[3],
      title: 'Suze Orman — Protection first',
      tips: [
        `Before you invest: get term life cover of ₹${Math.round(income * 12 * 20).toLocaleString('en-IN')} (20x annual income). Pure term costs ₹800–1,500/month at a young age. Avoid ULIP and whole life.`,
        `Health insurance: your company cover is not enough. Get a personal ₹10L+ family floater. Medical inflation is 14% p.a. in India — one hospitalisation can clear years of savings.`,
        `Emergency fund: Suze says 8–12 months. At your current expenses that's ₹${Math.round(income * totalPct / 100 * 9).toLocaleString('en-IN')}. Keep it in a liquid FD or sweep savings account — not in stocks.`,
        `Update nominees on all accounts — EPFO, mutual funds, bank accounts, insurance policies. It's free and takes 30 minutes. Do it this weekend.`,
      ],
    },
    {
      g: GURU_META[4],
      title: 'Morgan Housel — The psychology of your money',
      tips: [
        `Your invisible wealth this month: ${fmt(savAmt)}. It doesn't show up on Instagram. That's exactly the point.`,
        `"Wealth is what you don't see." The person driving a Fortuner and the person quietly investing ${fmt(savAmt)}/month — one looks richer. One is richer.`,
        `The biggest financial risk isn't market crashes — it's your own behaviour. Panic-selling, lifestyle creep, stopping SIPs when scared. Stay consistent.`,
        `At ${fmt(savAmt)}/month for 20 years: ${fmtL(compound(savAmt, 0.12, 20))}. No genius. No stock picks. No market timing. Just compounding and consistency.`,
      ],
    },
  ]

  return (
    <div className="p-5">
      <SectionEyebrow icon="users">5 advisors · your numbers · their wisdom</SectionEyebrow>
      <p className="text-[12px] text-[#8A8078] mb-5 leading-relaxed">All advice below is wired to your actual income and spending numbers from the Expenses tab. Change your numbers there and come back — the advice updates automatically.</p>

      <div className="flex flex-col gap-3">
        {gurus.map(({ g, title, tips }) => (
          <div key={g.init} className="rounded-[13px] p-[1rem_1.1rem] border-[1.5px]" style={{ background: g.bg, borderColor: g.bd }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[30px] h-[30px] rounded-full border-[1.5px] flex items-center justify-center text-[10px] font-bold flex-shrink-0" style={{ borderColor: g.bd, color: g.col, background: `${g.col}12` }}>{g.init}</div>
              <div className="text-[13px] font-bold" style={{ color: g.col }}>{title}</div>
            </div>
            <div className="flex flex-col gap-2">
              {tips.map((tip, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-[14px] flex-shrink-0 mt-0.5 leading-none" style={{ color: g.col }}>·</span>
                  <p className="text-[12px] leading-[1.65]" style={{ color: `${g.col}cc` }}>{tip}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 p-4 rounded-[12px] border-[1.5px] border-[#F0EBE3] bg-[#FDFCFB]">
        <div className="text-[11px] font-semibold text-[#1A1612] mb-2">Where all 5 agree</div>
        {['Emergency fund is non-negotiable — build it before anything else.', 'Invest early and let compounding work — every year of delay is expensive.', 'High-interest debt is the enemy — eliminate it with urgency.', 'Behaviour matters more than intelligence — stay consistent, don\'t panic.', 'Long-term thinking always beats short-term reactions.'].map((t, i) => (
          <div key={i} className="flex gap-2 mb-1.5">
            <i className="ti ti-check text-[#2E9E72] text-[13px] flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[12px] text-[#6B6058] leading-relaxed">{t}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
