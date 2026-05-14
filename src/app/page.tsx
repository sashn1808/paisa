'use client'
import { useState } from 'react'
import { useApp } from '@/hooks/useAppStore'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { ExpensesTab } from '@/components/tabs/ExpensesTab'
import { EMITab }      from '@/components/tabs/EMITab'
import { DebtTab }     from '@/components/tabs/DebtTab'
import { GoalsTab }    from '@/components/tabs/GoalsTab'
import { GurusTab }    from '@/components/tabs/GurusTab'
import { AGE_BRACKETS } from '@/lib/constants'
import { fmt, fmtL, compound } from '@/lib/utils'

const TABS = [
  { id: 'expenses', label: 'Expenses', icon: 'layout-grid' },
  { id: 'emi',      label: 'EMI',      icon: 'building-bank' },
  { id: 'debt',     label: 'Debt',     icon: 'credit-card' },
  { id: 'goals',    label: 'Goals',    icon: 'target' },
  { id: 'gurus',    label: 'Gurus',    icon: 'bulb' },
]

export default function Home() {
  const { income, age, setIncome, setAge, totalPct, savingsPct, healthScore, savingsTarget, fullSpendPct, emiMonthly, debtMonthly } = useApp()
  const [activeTab, setActiveTab] = useState('expenses')

  const expAmt = Math.round(income * fullSpendPct / 100)
  const savAmt = Math.round(income * savingsPct / 100)
  const sav20y = compound(savAmt, 0.12, 20)

  const statNote = (v: number, good: boolean, goodText: string, badText: string) =>
    ({ color: good ? '#2E9E72' : '#E05040', text: good ? goodText : badText })

  const idealTotal = 100 - savingsTarget
  const spentNote = statNote(fullSpendPct, fullSpendPct <= idealTotal, `${fullSpendPct}% — good`, `${fullSpendPct}% — high`)
  const savNote   = statNote(savingsPct, savingsPct >= savingsTarget, `${savingsPct}% · on track`, `${savingsPct}% · need ${savingsTarget}%`)

  return (
    <main className="max-w-2xl mx-auto min-h-screen bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">

      {/* Header */}
      <div className="bg-white px-5 pt-6 pb-4 border-b border-[#F0EBE3]">
        <div className="font-serif text-[19px] font-bold text-[#1A1612] mb-4">
          paisa <em className="text-[#F4845F] not-italic">— apna paisa, apni zindagi</em>
        </div>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-[#B0A090] mb-1">Monthly take-home</div>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-[20px] text-[#F4845F] pb-1">₹</span>
              <input
                type="number"
                value={income}
                onChange={e => setIncome(+e.target.value || 75000)}
                className="bg-transparent border-none font-serif text-[44px] font-bold text-[#1A1612] w-[230px] outline-none tracking-[-2px] leading-none focus:text-[#F4845F] transition-colors"
                aria-label="Monthly take-home income"
              />
            </div>
            <div className="text-[11px] text-[#B0A090] mt-1">tap to edit · all tabs update live</div>
            <div className="flex items-center gap-1.5 mt-3">
              <span className="text-[10px] uppercase tracking-[0.13em] text-[#B0A090] mr-1">Age</span>
              {AGE_BRACKETS.map(b => (
                <button
                  key={b.id}
                  onClick={() => setAge(b.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                    age === b.id
                      ? 'bg-[#F4845F] text-white shadow-sm'
                      : 'bg-[#F5F0EB] text-[#8A8078] hover:bg-[#EDE6DD]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
          <ScoreRing score={healthScore} />
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex bg-white border-b border-[#F0EBE3] overflow-x-auto scrollbar-hide">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex-shrink-0 px-4 py-2.5 text-[12px] font-medium border-b-[2.5px] transition-all whitespace-nowrap ${
              activeTab === t.id
                ? 'text-[#F4845F] border-[#F4845F]'
                : 'text-[#B0A090] border-transparent hover:text-[#6B6058]'
            }`}
          >
            <i className={`ti ti-${t.icon} text-[13px] mr-1 align-[-1px]`} aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Stats strip — always visible */}
      <div className="grid grid-cols-3 border-b border-[#F0EBE3]">
        <div className="p-[0.9rem_1.1rem] border-r border-[#F0EBE3]">
          <div className="text-[10px] uppercase tracking-[0.13em] text-[#B0A090] mb-1">Spent</div>
          <div className="font-serif text-[21px] font-semibold text-[#1A1612]">{fmt(expAmt)}</div>
          <div className="text-[11px] mt-0.5" style={{ color: spentNote.color }}>{spentNote.text}</div>
        </div>
        <div className="p-[0.9rem_1.1rem] border-r border-[#F0EBE3]">
          <div className="text-[10px] uppercase tracking-[0.13em] text-[#B0A090] mb-1">Saved</div>
          <div className="font-serif text-[21px] font-semibold" style={{ color: savingsPct >= 20 ? '#2E9E72' : savingsPct >= 10 ? '#E8A030' : '#E05040' }}>{fmt(savAmt)}</div>
          <div className="text-[11px] mt-0.5" style={{ color: savNote.color }}>{savNote.text}</div>
        </div>
        <div className="p-[0.9rem_1.1rem]">
          <div className="text-[10px] uppercase tracking-[0.13em] text-[#B0A090] mb-1">In 20 yrs</div>
          <div className="font-serif text-[21px] font-semibold text-[#F4845F]">{fmtL(sav20y)}</div>
          <div className="text-[11px] text-[#B0A090] mt-0.5">12% SIP</div>
        </div>
      </div>

      {/* Tab panels */}
      <div>
        {activeTab === 'expenses' && <ExpensesTab />}
        {activeTab === 'emi'      && <EMITab />}
        {activeTab === 'debt'     && <DebtTab />}
        {activeTab === 'goals'    && <GoalsTab />}
        {activeTab === 'gurus'    && <GurusTab />}
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[#F0EBE3] text-center">
        <p className="text-[11px] text-[#C0B8B0]">Built with advice from Ramit Sethi · Dave Ramsey · Warren Buffett · Suze Orman · Morgan Housel</p>
        <p className="text-[10px] text-[#D0C8C0] mt-1">For educational purposes only. Not financial advice.</p>
      </div>

    </main>
  )
}
