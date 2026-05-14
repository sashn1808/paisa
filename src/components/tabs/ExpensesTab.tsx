'use client'
import { useRef, useEffect } from 'react'
import { Chart, ArcElement, DoughnutController, Tooltip, Legend } from 'chart.js'
import { useApp } from '@/hooks/useAppStore'
import { CATS } from '@/lib/constants'
import { fmt, fmtL, compound } from '@/lib/utils'
import { SectionEyebrow } from '@/components/ui/primitives'

Chart.register(ArcElement, DoughnutController, Tooltip, Legend)

export function ExpensesTab() {
  const { income, pcts, setPct, totalPct, savingsPct, healthScore, resetExpenses, ideals, savingsTarget, emiMonthly, debtMonthly, fullSpendPct } = useApp()
  const donutRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)

  const expAmt   = Math.round(income * totalPct / 100)
  const savAmt   = Math.round(income * savingsPct / 100)

  useEffect(() => {
    if (!donutRef.current) return
    const data = CATS.map(c => Math.round(income * pcts[c.id] / 100))

    if (chartRef.current) {
      chartRef.current.data.datasets[0].data = data
      chartRef.current.update()
      return
    }
    chartRef.current = new Chart(donutRef.current, {
      type: 'doughnut',
      data: {
        labels: CATS.map(c => c.name),
        datasets: [{ data, backgroundColor: CATS.map(c => c.col), borderWidth: 3, borderColor: '#fff' }],
      },
      options: {
        responsive: false, cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: d => ` ${d.label}: ${fmt(d.raw as number)}` }, backgroundColor: '#1A1612', bodyColor: '#F0EBE3' },
        },
      },
    })
    return () => { chartRef.current?.destroy(); chartRef.current = null }
  }, [income, pcts])

  const healthChecks = [
    { label: 'Savings rate', v: savingsPct, ok: savingsPct >= savingsTarget, tip: savingsPct >= savingsTarget ? 'On target. Automate on salary day.' : `Need ${savingsTarget - savingsPct}% more. Cut dining & shopping first.` },
    { label: 'Rent / EMI',   v: pcts.rent ?? 0, ok: (pcts.rent ?? 0) <= (ideals.rent ?? 30), tip: (pcts.rent ?? 0) <= (ideals.rent ?? 30) ? `Within the ${ideals.rent ?? 30}% safe ceiling.` : `${(pcts.rent ?? 0) - (ideals.rent ?? 30)}% over. Plan to renegotiate.` },
    { label: 'Dining & fun', v: pcts.dining ?? 0, ok: (pcts.dining ?? 0) <= (ideals.dining ?? 5), tip: (pcts.dining ?? 0) <= (ideals.dining ?? 5) ? 'Leisure well controlled.' : 'Easy to cut — cook 3 more days/week.' },
    { label: 'Health budget', v: pcts.health ?? 0, ok: (pcts.health ?? 0) >= (ideals.health ?? 3), tip: (pcts.health ?? 0) >= (ideals.health ?? 3) ? 'Protected. Never cut this.' : `Aim for at least ${ideals.health ?? 3}% at your age.` },
  ]

  const emiPct  = income > 0 ? Math.round(emiMonthly / income * 100) : 0
  const debtPct = income > 0 ? Math.round(debtMonthly / income * 100) : 0
  const compareRows = [
    { l: 'Rent',      ideal: ideals.rent ?? 30, yours: pcts.rent ?? 0,    col: CATS[0].col },
    ...(emiPct > 0 ? [{ l: 'Loan EMIs', ideal: 0, yours: emiPct, col: '#5B8FE8' }] : []),
    ...(debtPct > 0 ? [{ l: 'Debt', ideal: 0, yours: debtPct, col: '#E85B7A' }] : []),
    { l: 'Food',      ideal: ideals.food ?? 15, yours: pcts.food ?? 0,    col: CATS[1].col },
    { l: 'Transport', ideal: ideals.transport ?? 8,  yours: pcts.transport ?? 0, col: CATS[2].col },
    { l: 'Dining',    ideal: ideals.dining ?? 5,  yours: pcts.dining ?? 0,  col: CATS[6].col },
    { l: 'Shopping',  ideal: ideals.shopping ?? 5, yours: pcts.shopping ?? 0,col: CATS[7].col },
    { l: 'Savings',   ideal: savingsTarget, yours: savingsPct, col: '#2E9E72', inv: true },
  ]

  return (
    <div className="p-5">
      <SectionEyebrow icon="adjustments-horizontal">Drag bars to adjust spending</SectionEyebrow>

      {/* Category cards */}
      <div className="grid grid-cols-2 gap-2.5 mb-5">
        {CATS.map(c => {
          const p   = pcts[c.id] ?? 0
          const amt = Math.round(income * p / 100)
          const ideal = ideals[c.id] ?? c.ideal
          const over = p > ideal
          const fw   = Math.min(100, (p / c.max) * 100)
          return (
            <div key={c.id} className="rounded-[14px] p-[0.95rem_1rem] border-[1.5px] hover:-translate-y-px transition-transform" style={{ background: c.bg, borderColor: c.bd }}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center" style={{ background: c.ib }}>
                  <i className={`ti ti-${c.icon} text-[16px]`} style={{ color: c.ic }} aria-hidden="true" />
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold" style={{ background: over ? 'rgba(220,60,40,0.1)' : c.ib, color: over ? '#C03030' : c.col }}>
                  {over ? `+${p - ideal}% over` : 'ideal'}
                </span>
              </div>
              <div className="text-[12px] font-medium mb-0.5" style={{ color: c.col }}>{c.name}</div>
              <div className="font-serif text-[18px] font-bold mb-1.5" style={{ color: c.col }}>{fmt(amt)}</div>
              <div className="h-1 rounded-full overflow-hidden mb-1 relative" style={{ background: 'rgba(0,0,0,0.07)' }}>
                <div className="h-full rounded-full transition-all duration-300" style={{ width: `${fw}%`, background: over ? '#DC5038' : c.col }} />
                <input
                  type="range" min="0" max={c.max} step="1" value={p}
                  onChange={e => setPct(c.id, +e.target.value)}
                  className="absolute top-1/2 -translate-y-1/2 w-full opacity-0 cursor-pointer"
                  style={{ color: c.col }}
                  aria-label={`${c.name} percentage`}
                />
              </div>
              <div className="text-[11px] font-medium" style={{ color: c.col }}>{p}%</div>
            </div>
          )
        })}
      </div>

      {/* Loan & Debt obligations — auto-pulled */}
      {emiMonthly === 0 && debtMonthly === 0 && (
        <div className="rounded-[10px] p-[0.6rem_0.9rem] mb-5 border-[1.5px] border-dashed border-[#F0EBE3] flex items-center gap-2">
          <i className="ti ti-link text-[#B0A090] text-[13px]" aria-hidden="true" />
          <span className="text-[11px] text-[#B0A090] leading-snug">Have loans or debts? Add them in the EMI or Debt tabs — they'll appear here automatically and count toward your total spending.</span>
        </div>
      )}
      {(emiMonthly > 0 || debtMonthly > 0) && (
        <div className="mb-5">
          <SectionEyebrow icon="link">Monthly obligations · from EMI & Debt tabs</SectionEyebrow>
          <div className="grid grid-cols-2 gap-2.5">
            {emiMonthly > 0 && (
              <div className="rounded-[14px] p-[0.95rem_1rem] border-[1.5px] border-[#AABFF5] bg-[#EEF3FD]">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center bg-[#D0DCFA]">
                    <i className="ti ti-building-bank text-[16px] text-[#3468C8]" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold bg-[#D0DCFA] text-[#3468C8]">auto</span>
                </div>
                <div className="text-[12px] font-medium mb-0.5 text-[#3468C8]">Loan EMIs</div>
                <div className="font-serif text-[18px] font-bold text-[#3468C8]">{fmt(emiMonthly)}</div>
                <div className="text-[11px] text-[#5B8FE8] mt-1">{income > 0 ? Math.round(emiMonthly / income * 100) : 0}% of income</div>
              </div>
            )}
            {debtMonthly > 0 && (
              <div className="rounded-[14px] p-[0.95rem_1rem] border-[1.5px] border-[#F5AABC] bg-[#FDEEF2]">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center bg-[#FAD0DC]">
                    <i className="ti ti-credit-card text-[16px] text-[#C43060]" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold bg-[#FAD0DC] text-[#C43060]">auto</span>
                </div>
                <div className="text-[12px] font-medium mb-0.5 text-[#C43060]">Debt payments</div>
                <div className="font-serif text-[18px] font-bold text-[#C43060]">{fmt(debtMonthly)}</div>
                <div className="text-[11px] text-[#E85B7A] mt-1">{income > 0 ? Math.round(debtMonthly / income * 100) : 0}% of income</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Donut */}
      <div className="-mx-5 px-5 py-5 bg-[#FDFCFB] border-y border-[#F0EBE3] mb-5 grid grid-cols-[155px_1fr] gap-6 items-center">
        <div className="relative">
          <canvas ref={donutRef} width={155} height={155} role="img" aria-label="Spending breakdown donut chart">Expense breakdown by category.</canvas>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <div className="font-serif text-2xl font-bold text-[#1A1612]">{fullSpendPct}%</div>
            <div className="text-[10px] uppercase tracking-wider text-[#B0A090] mt-0.5">total</div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          {CATS.map(c => {
            const amt   = Math.round(income * (pcts[c.id] ?? 0) / 100)
            const grandTotal = income * fullSpendPct / 100
            const p     = grandTotal > 0 ? Math.round(amt / grandTotal * 100) : 0
            return (
              <div key={c.id} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-[2px] flex-shrink-0" style={{ background: c.col }} />
                <span className="text-[11px] text-[#6B6058] flex-1">{c.name}</span>
                <span className="font-serif text-[12px] font-semibold text-[#1A1612]">{fmt(amt)}<span className="text-[10px] text-[#B0A090] ml-0.5">{p}%</span></span>
              </div>
            )
          })}
          {emiMonthly > 0 && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-[2px] flex-shrink-0" style={{ background: '#5B8FE8' }} />
              <span className="text-[11px] text-[#6B6058] flex-1">Loan EMIs</span>
              <span className="font-serif text-[12px] font-semibold text-[#1A1612]">{fmt(emiMonthly)}</span>
            </div>
          )}
          {debtMonthly > 0 && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-[2px] flex-shrink-0" style={{ background: '#E85B7A' }} />
              <span className="text-[11px] text-[#6B6058] flex-1">Debt payments</span>
              <span className="font-serif text-[12px] font-semibold text-[#1A1612]">{fmt(debtMonthly)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Health checks */}
      <SectionEyebrow icon="heart-rate-monitor">Financial health checks</SectionEyebrow>
      <div className="grid grid-cols-2 gap-2 mb-5">
        {healthChecks.map(c => {
          const okC = c.ok ? '#2E9E72' : '#E85B7A'
          return (
            <div key={c.label} className="rounded-[12px] p-[0.8rem_0.95rem] border-[1.5px]" style={{ background: c.ok ? '#EBF8F2' : '#FDEEF2', borderColor: c.ok ? '#9ADFC2' : '#F5AABC' }}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-medium text-[#1A1612]">{c.label}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold" style={{ background: c.ok ? 'rgba(46,158,114,.12)' : 'rgba(232,91,122,.12)', color: okC }}>{c.v}% {c.ok ? '✓' : '↑'}</span>
              </div>
              <div className="h-[3px] rounded-full overflow-hidden mb-1.5" style={{ background: 'rgba(0,0,0,0.06)' }}>
                <div className="h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, c.v / 40 * 100)}%`, background: okC }} />
              </div>
              <p className="text-[11px] leading-[1.5] text-[#8A8078]">{c.tip}</p>
            </div>
          )
        })}
      </div>

      {/* SIP box */}
      <div className="rounded-[14px] p-[1.1rem_1.25rem] border-[1.5px] border-[#F4845F] mb-5">
        <div className="text-[10px] uppercase tracking-[0.17em] text-[#F4845F] font-semibold mb-3">If you invest your savings monthly · 12% p.a. SIP</div>
        <div className="grid grid-cols-4 gap-3">
          {([3,5,10,20] as const).map(y => (
            <div key={y}>
              <div className="text-[10px] text-[#B0A090] mb-0.5">{y} yrs</div>
              <div className="font-serif text-[17px] font-bold text-[#1A1612]">{fmtL(compound(savAmt, 0.12, y))}</div>
              <div className="text-[10px] text-[#F4845F] mt-0.5">{fmt(savAmt)}/mo</div>
            </div>
          ))}
        </div>
      </div>

      {/* Compare */}
      <SectionEyebrow icon="scale">Ideal vs. yours</SectionEyebrow>
      <div className="mb-5">
        <div className="flex gap-3.5 mb-2.5 text-[10px] text-[#B0A090] uppercase tracking-[0.08em]">
          <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 rounded-[2px] bg-[#E8E0D4]" />Ideal</span>
          <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 rounded-[2px] bg-[#F4845F]" />Yours</span>
        </div>
        {compareRows.map(r => {
          const ok = (r as any).inv ? r.yours >= r.ideal : r.yours <= r.ideal
          const yc = ok ? r.col : '#E85B7A'
          return (
            <div key={r.l} className="flex items-center gap-2.5 mb-2">
              <div className="text-[11px] text-[#8A8078] w-[70px] flex-shrink-0">{r.l}</div>
              <div className="flex-1 flex flex-col gap-0.5">
                <div className="h-[5px] bg-[#F0EBE3] rounded-full overflow-hidden"><div className="h-full rounded-full bg-[#DDD4C4]" style={{ width: `${Math.min(100, r.ideal / 55 * 100)}%` }} /></div>
                <div className="h-[5px] bg-[#F0EBE3] rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, r.yours / 55 * 100)}%`, background: yc }} /></div>
              </div>
              <div className="text-[10px] text-[#B0A090] min-w-[56px] text-right">{r.ideal}% · <span style={{ color: yc, fontWeight: 600 }}>{r.yours}%</span></div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-[0.8rem_1rem] rounded-[12px] border-[1.5px] border-[#F0EBE3] bg-[#FDFCFB]">
        <p className="text-[11px] text-[#B0A090] italic leading-snug">"Spend extravagantly on what you love.<br />Cut ruthlessly on what you don't." — Ramit Sethi</p>
        <button onClick={resetExpenses} className="text-[11px] text-[#F4845F] font-medium hover:text-[#D4603A] transition-colors ml-3 flex-shrink-0">
          <i className="ti ti-refresh mr-1" aria-hidden="true" />Reset
        </button>
      </div>
    </div>
  )
}
