'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import { Chart, ArcElement, DoughnutController, LineElement, PointElement, LinearScale, CategoryScale, LineController, Tooltip, Legend, Filler } from 'chart.js'
import { useApp } from '@/hooks/useAppStore'
import { LOAN_DEFAULTS } from '@/lib/constants'
import { fmt, fmtL, calcEMI } from '@/lib/utils'
import { SectionEyebrow, Field, FieldInput, FieldRow } from '@/components/ui/primitives'

Chart.register(ArcElement, DoughnutController, LineElement, PointElement, LinearScale, CategoryScale, LineController, Tooltip, Legend, Filler)

const LOAN_TYPES = [
  { id: 'home',      label: 'Home',      icon: 'home'      },
  { id: 'car',       label: 'Car',       icon: 'car'       },
  { id: 'personal',  label: 'Personal',  icon: 'user'      },
  { id: 'education', label: 'Education', icon: 'school'    },
  { id: 'gold',      label: 'Gold',      icon: 'diamond'   },
  { id: 'business',  label: 'Business',  icon: 'briefcase' },
]

export function EMITab() {
  const { income, emis, addEmi, removeEmi } = useApp()
  const [loanType, setLoanType] = useState('home')
  const [principal, setPrincipal] = useState(5000000)
  const [rate, setRate] = useState(8.5)
  const [tenure, setTenure] = useState(20)
  const [downPayment, setDownPayment] = useState(0)
  const [toast, setToast] = useState('')

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }, [])

  const pieRef  = useRef<HTMLCanvasElement>(null)
  const lineRef = useRef<HTMLCanvasElement>(null)
  const pieChart  = useRef<Chart | null>(null)
  const lineChart = useRef<Chart | null>(null)

  const loanAmt  = Math.max(0, principal - downPayment)
  const emi      = calcEMI(loanAmt, rate, tenure)
  const totalPay = emi * tenure * 12
  const totalInt = totalPay - loanAmt
  const emiPct   = Math.round(emi / income * 100)
  const affordable = emiPct <= 40

  useEffect(() => {
    if (!pieRef.current) return
    if (pieChart.current) { pieChart.current.data.datasets[0].data = [loanAmt, totalInt]; pieChart.current.update(); }
    else {
      pieChart.current = new Chart(pieRef.current, {
        type: 'doughnut',
        data: { labels: ['Principal', 'Interest'], datasets: [{ data: [loanAmt, totalInt], backgroundColor: ['#2E9E72', '#E85B7A'], borderWidth: 2, borderColor: '#fff' }] },
        options: { responsive: false, cutout: '65%', plugins: { legend: { display: false } } },
      })
    }
  }, [loanAmt, totalInt])

  useEffect(() => {
    const r = rate / 12 / 100
    const labels: string[] = [], bals: number[] = []
    let bal = loanAmt
    for (let y = 0; y <= tenure; y++) {
      labels.push(`Yr ${y}`)
      bals.push(Math.max(0, Math.round(bal)))
      if (y < tenure) for (let m = 0; m < 12; m++) { const int = bal * r; bal -= (emi - int) }
    }
    if (!lineRef.current) return
    if (lineChart.current) { lineChart.current.data.labels = labels; lineChart.current.data.datasets[0].data = bals; lineChart.current.update(); }
    else {
      lineChart.current = new Chart(lineRef.current, {
        type: 'line',
        data: { labels, datasets: [{ label: 'Balance', data: bals, borderColor: '#F4845F', backgroundColor: 'rgba(244,132,95,0.08)', fill: true, tension: 0.4, pointRadius: 2, pointBackgroundColor: '#F4845F' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: d => ` ${fmtL(d.raw as number)}` } } }, scales: { y: { ticks: { callback: v => fmtL(v as number) }, grid: { color: 'rgba(240,235,227,.8)' } }, x: { grid: { display: false }, ticks: { maxTicksLimit: 8, font: { size: 10 } } } } },
      })
    }
    return () => { if (!lineRef.current) { lineChart.current?.destroy(); lineChart.current = null } }
  }, [loanAmt, rate, tenure, emi])

  function setLoan(type: string) {
    const d = LOAN_DEFAULTS[type]
    setLoanType(type); setPrincipal(d.p); setRate(d.r); setTenure(d.t); setDownPayment(0)
  }

  const ppct = Math.round(loanAmt / totalPay * 100)
  const ipct = 100 - ppct

  return (
    <div className="p-5">
      <SectionEyebrow icon="building-bank">Choose loan type</SectionEyebrow>
      <div className="grid grid-cols-3 gap-2 mb-5">
        {LOAN_TYPES.map(l => (
          <button key={l.id} onClick={() => setLoan(l.id)} className={`py-2.5 px-1.5 border-[1.5px] rounded-[11px] text-[11px] font-medium text-center transition-all ${loanType === l.id ? 'border-[#F4845F] text-[#F4845F] bg-[#FEF3EE]' : 'border-[#F0EBE3] text-[#8A8078] bg-white hover:border-[#F4845F] hover:text-[#F4845F]'}`}>
            <i className={`ti ti-${l.icon} block text-[19px] mb-1 text-inherit`} aria-hidden="true" />
            {l.label}
          </button>
        ))}
      </div>

      <SectionEyebrow icon="settings">Loan details</SectionEyebrow>
      <div className="border-[1.5px] border-[#F0EBE3] rounded-[13px] p-4 mb-4 bg-[#FDFCFB]">
        <div className="grid grid-cols-2 gap-3 mb-2">
          <Field label="Loan amount (₹)">
            <FieldRow prefix="₹"><FieldInput type="number" value={principal} onChange={e => setPrincipal(+e.target.value)} /></FieldRow>
            <input type="range" min="100000" max="50000000" step="50000" value={principal} onChange={e => setPrincipal(+e.target.value)} className="w-full mt-1" style={{ color: '#F4845F', accentColor: '#F4845F' }} aria-label="Loan amount" />
          </Field>
          <Field label="Interest rate (% p.a.)">
            <div className="flex items-center gap-1"><FieldInput type="number" value={rate} step="0.1" onChange={e => setRate(+e.target.value)} /><span className="text-[12px] text-[#B0A090]">%</span></div>
            <input type="range" min="4" max="24" step="0.1" value={rate} onChange={e => setRate(+e.target.value)} className="w-full mt-1" style={{ accentColor: '#F4845F' }} aria-label="Interest rate" />
          </Field>
          <Field label="Tenure (years)">
            <div className="flex items-center gap-1"><FieldInput type="number" value={tenure} min="1" max="30" onChange={e => setTenure(+e.target.value)} /><span className="text-[12px] text-[#B0A090]">yrs</span></div>
            <input type="range" min="1" max="30" step="1" value={tenure} onChange={e => setTenure(+e.target.value)} className="w-full mt-1" style={{ accentColor: '#F4845F' }} aria-label="Tenure" />
          </Field>
          <Field label="Down payment (₹)">
            <FieldRow prefix="₹"><FieldInput type="number" value={downPayment} onChange={e => setDownPayment(+e.target.value)} /></FieldRow>
          </Field>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="rounded-[12px] p-[0.85rem_1rem] border-[1.5px] border-[#FAC4AE] bg-[#FEF3EE] text-center"><div className="font-serif text-[19px] font-bold text-[#D4603A]">{fmt(emi)}</div><div className="text-[11px] text-[#D4603A]">Monthly EMI</div></div>
        <div className="rounded-[12px] p-[0.85rem_1rem] border-[1.5px] border-[#F5AABC] bg-[#FDEEF2] text-center"><div className="font-serif text-[19px] font-bold text-[#C03060]">{fmtL(totalInt)}</div><div className="text-[11px] text-[#C03060]">Total interest</div></div>
        <div className="rounded-[12px] p-[0.85rem_1rem] border-[1.5px] border-[#9ADFC2] bg-[#EBF8F2] text-center"><div className="font-serif text-[19px] font-bold text-[#1F7A56]">{fmtL(totalPay)}</div><div className="text-[11px] text-[#1F7A56]">Total payment</div></div>
      </div>

      <div className={`rounded-[12px] p-[0.85rem_1rem] mb-4 border-[1.5px] ${affordable ? 'bg-[#EBF8F2] border-[#9ADFC2]' : 'bg-[#FDEEF2] border-[#F5AABC]'}`}>
        <div className={`text-[12px] font-semibold mb-1 ${affordable ? 'text-[#1F7A56]' : 'text-[#C03060]'}`}>{affordable ? '✓ Affordable' : '⚠ Stretch — use caution'}</div>
        <p className={`text-[12px] leading-relaxed ${affordable ? 'text-[#2E9E72]' : 'text-[#E85B7A]'}`}>EMI is <strong>{fmt(emi)}/month ({emiPct}% of income)</strong>. {affordable ? 'Within the safe 40% ceiling.' : 'Exceeds the recommended 40% of take-home. Consider a larger down payment or longer tenure.'}</p>
      </div>

      <button
        onClick={() => {
          addEmi({ name: `${LOAN_TYPES.find(l => l.id === loanType)?.label || loanType} loan`, type: loanType, emi, principal: loanAmt, rate, tenure })
          showToast(`${fmt(emi)}/mo added to your Expenses tab`)
        }}
        className="w-full py-[9px] mb-4 bg-[#F4845F] text-white rounded-[10px] text-[13px] font-semibold hover:opacity-90 transition-opacity"
      >
        <i className="ti ti-plus mr-1" aria-hidden="true" />Save this EMI to my budget
      </button>

      {toast && (
        <div className="mb-4 rounded-[10px] p-[0.7rem_1rem] border-[1.5px] border-[#9ADFC2] bg-[#EBF8F2] flex items-center gap-2 animate-fade-in">
          <i className="ti ti-check text-[#2E9E72] text-[14px]" aria-hidden="true" />
          <span className="text-[12px] text-[#1F7A56] font-medium">{toast}</span>
          <i className="ti ti-arrow-right text-[#2E9E72] text-[12px] ml-auto" aria-hidden="true" />
          <span className="text-[11px] text-[#2E9E72]">Expenses tab</span>
        </div>
      )}

      {emis.length > 0 && (
        <div className="mb-4">
          <SectionEyebrow icon="list">Saved EMIs · auto-linked to Expenses</SectionEyebrow>
          <div className="flex flex-col gap-2">
            {emis.map(e => (
              <div key={e.id} className="rounded-[12px] p-[0.8rem_1rem] border-[1.5px] border-[#FAC4AE] bg-[#FEF3EE] flex items-center justify-between">
                <div>
                  <div className="text-[12px] font-semibold text-[#D4603A]">{e.name}</div>
                  <div className="text-[11px] text-[#B0A090]">{fmtL(e.principal)} · {e.rate}% · {e.tenure}yr</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-serif text-[15px] font-bold text-[#D4603A]">{fmt(e.emi)}<span className="text-[10px] font-normal text-[#B0A090]">/mo</span></div>
                  </div>
                  <button onClick={() => removeEmi(e.id)} className="text-[10px] px-2 py-0.5 rounded-[7px] border border-[rgba(220,60,40,.25)] text-[#C04030] hover:bg-[rgba(220,60,40,.06)] transition-colors">
                    <i className="ti ti-trash" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
            <div className="text-[11px] text-[#B0A090] text-center mt-1">Total: {fmt(emis.reduce((a, e) => a + e.emi, 0))}/month — shown in Expenses tab</div>
          </div>
        </div>
      )}

      <div className="border-[1.5px] border-[#F0EBE3] rounded-[13px] p-4 mb-4 bg-[#FDFCFB]">
        <SectionEyebrow icon="chart-pie" className="mb-3">Principal vs. interest</SectionEyebrow>
        <div className="flex gap-4 items-center">
          <canvas ref={pieRef} width={120} height={120} role="img" aria-label="Principal vs interest split">Principal and interest breakdown.</canvas>
          <div className="flex flex-col gap-2 text-[12px]">
            {[{ l: 'Principal', v: loanAmt, p: ppct, c: '#2E9E72' }, { l: 'Interest', v: totalInt, p: ipct, c: '#E85B7A' }, { l: 'Down payment', v: downPayment, p: null, c: '#D0C8C0' }].map(x => (
              <div key={x.l} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-[2px]" style={{ background: x.c }} />
                <span className="text-[#6B6058] flex-1">{x.l}</span>
                <span className="font-serif font-semibold text-[#1A1612]">{fmtL(x.v)}{x.p !== null && <span className="text-[10px] text-[#B0A090] ml-1">{x.p}%</span>}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-[1.5px] border-[#F0EBE3] rounded-[13px] p-4 bg-[#FDFCFB]">
        <SectionEyebrow icon="trending-down" className="mb-3">Loan balance over time</SectionEyebrow>
        <div className="relative w-full h-[150px]">
          <canvas ref={lineRef} role="img" aria-label="Loan outstanding balance by year">Loan balance decreasing over time.</canvas>
        </div>
      </div>
    </div>
  )
}
