'use client'
import { useState } from 'react'
import { useApp, Debt } from '@/hooks/useAppStore'
import { DEBT_TYPES } from '@/lib/constants'
import { fmt, fmtL } from '@/lib/utils'
import { SectionEyebrow, EmptyState, AddButton, Field, FieldInput, FieldRow } from '@/components/ui/primitives'

export function DebtTab() {
  const { debts, addDebt, removeDebt } = useApp()
  const [form, setForm] = useState({ name: '', type: 'credit', total: '', rate: '', minpay: '', paid: '' })

  function handleAdd() {
    if (!form.name || !form.total) return
    addDebt({ name: form.name, type: form.type, total: +form.total, rate: +form.rate || 0, minpay: +form.minpay || 0, paid: +form.paid || 0 })
    setForm({ name: '', type: 'credit', total: '', rate: '', minpay: '', paid: '' })
  }

  const totalOwed = debts.reduce((a, d) => a + d.owed, 0)
  const totalMin  = debts.reduce((a, d) => a + d.minpay, 0)
  const totalInt  = debts.reduce((a, d) => a + d.owed * d.rate / 100, 0)
  const snowball  = [...debts].sort((a, b) => a.owed - b.owed)[0]
  const avalanche = [...debts].sort((a, b) => b.rate - a.rate)[0]

  return (
    <div className="p-5">
      <div className="rounded-[10px] p-[0.6rem_0.9rem] mb-4 border-[1.5px] border-[#AABFF5] bg-[#EEF3FD] flex items-center gap-2">
        <i className="ti ti-link text-[#5B8FE8] text-[13px]" aria-hidden="true" />
        <span className="text-[11px] text-[#3468C8] leading-snug">Your minimum payments are auto-linked to the Expenses tab. Add debts here and they'll show up in your total spending.</span>
      </div>

      <SectionEyebrow icon="plus-circle">Add a debt</SectionEyebrow>
      <div className="border-[1.5px] border-[#F0EBE3] rounded-[13px] p-4 mb-5 bg-[#FDFCFB]">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <Field label="Debt name"><FieldInput placeholder="e.g. HDFC Credit Card" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></Field>
          <Field label="Type">
            <select className="border-b border-[#F0EBE3] bg-transparent text-[14px] text-[#1A1612] outline-none py-0.5 px-1 focus:border-[#F4845F] cursor-pointer" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              <option value="credit">Credit card</option>
              <option value="personal">Personal loan</option>
              <option value="home">Home loan</option>
              <option value="car">Car loan</option>
              <option value="education">Education loan</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Total owed (₹)"><FieldRow prefix="₹"><FieldInput type="number" placeholder="150000" value={form.total} onChange={e => setForm(f => ({ ...f, total: e.target.value }))} /></FieldRow></Field>
          <Field label="Interest rate (%)"><FieldInput type="number" placeholder="18" step="0.1" value={form.rate} onChange={e => setForm(f => ({ ...f, rate: e.target.value }))} /></Field>
          <Field label="Min payment (₹/mo)"><FieldRow prefix="₹"><FieldInput type="number" placeholder="5000" value={form.minpay} onChange={e => setForm(f => ({ ...f, minpay: e.target.value }))} /></FieldRow></Field>
          <Field label="Paid so far (₹)"><FieldRow prefix="₹"><FieldInput type="number" placeholder="0" value={form.paid} onChange={e => setForm(f => ({ ...f, paid: e.target.value }))} /></FieldRow></Field>
        </div>
        <AddButton onClick={handleAdd}><i className="ti ti-plus mr-1" aria-hidden="true" />Add debt</AddButton>
      </div>

      {debts.length === 0 ? (
        <EmptyState icon="credit-card">No debts yet. Add one above to get started.</EmptyState>
      ) : (
        <>
          <SectionEyebrow icon="list">Your debts</SectionEyebrow>
          <div className="flex flex-col gap-2 mb-5">
            {debts.map(d => {
              const dt  = DEBT_TYPES[d.type] || DEBT_TYPES.other
              const pp  = Math.min(100, Math.round(d.paid / d.total * 100))
              const r   = d.rate / 12 / 100
              const mo  = d.minpay > d.owed * r ? Math.ceil(Math.log(d.minpay / (d.minpay - d.owed * r)) / Math.log(1 + r)) : 999
              return (
                <div key={d.id} className="rounded-[13px] p-[0.9rem_1.1rem] border-[1.5px]" style={{ background: dt.bg, borderColor: dt.bd }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[13px] font-semibold" style={{ color: dt.col }}>{d.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${dt.bd}50`, color: dt.col }}>{d.type}</span>
                  </div>
                  <div className="flex gap-4 mb-1.5 flex-wrap">
                    {[['Outstanding', fmtL(d.owed)], ['Rate', `${d.rate}% p.a.`], ['Min/month', fmt(d.minpay)], ['Payoff in', mo < 500 ? `${mo}mo` : '∞']].map(([l, v]) => (
                      <div key={l}><div className="text-[10px] text-[#B0A090]">{l}</div><div className="font-serif text-[13px] font-semibold text-[#1A1612]">{v}</div></div>
                    ))}
                  </div>
                  <div className="h-[5px] bg-[#F0EBE3] rounded-full overflow-hidden mb-1"><div className="h-full rounded-full" style={{ width: `${pp}%`, background: dt.col }} /></div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#B0A090]">{pp}% paid · {fmt(d.paid)} of {fmtL(d.total)}</span>
                    <button onClick={() => removeDebt(d.id)} className="text-[10px] px-2 py-0.5 rounded-[7px] border border-[rgba(220,60,40,.25)] text-[#C04030] hover:bg-[rgba(220,60,40,.06)] transition-colors"><i className="ti ti-trash mr-0.5" aria-hidden="true" />Remove</button>
                  </div>
                </div>
              )
            })}
          </div>

          <SectionEyebrow icon="chart-bar">Summary</SectionEyebrow>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="rounded-[12px] p-3 border-[1.5px] border-[#F5AABC] bg-[#FDEEF2] text-center"><div className="font-serif text-[17px] font-bold text-[#C03060]">{fmtL(totalOwed)}</div><div className="text-[11px] text-[#C03060]">Total owed</div></div>
            <div className="rounded-[12px] p-3 border-[1.5px] border-[#F0CC88] bg-[#FDF5E8] text-center"><div className="font-serif text-[17px] font-bold text-[#C07818]">{fmt(totalMin)}/mo</div><div className="text-[11px] text-[#C07818]">Min payments</div></div>
            <div className="rounded-[12px] p-3 border-[1.5px] border-[#FAC4AE] bg-[#FEF3EE] text-center"><div className="font-serif text-[17px] font-bold text-[#D4603A]">{fmtL(totalInt)}</div><div className="text-[11px] text-[#D4603A]">Annual interest</div></div>
          </div>

          <div className="rounded-[12px] p-[0.9rem_1rem] mb-2 border-[1.5px] border-[#9ADFC2] bg-[#EBF8F2]">
            <div className="text-[12px] font-semibold text-[#1F7A56] mb-1"><i className="ti ti-snowflake mr-1" aria-hidden="true" />Ramsey snowball — pay this first</div>
            <p className="text-[12px] text-[#2E9E72] leading-relaxed">{snowball ? <><strong>{snowball.name}</strong> — {fmtL(snowball.owed)} owed. Smallest balance = quickest win = motivation.</> : 'Add debts to see.'}</p>
          </div>
          <div className="rounded-[12px] p-[0.9rem_1rem] border-[1.5px] border-[#F0CC88] bg-[#FDF5E8]">
            <div className="text-[12px] font-semibold text-[#C07818] mb-1"><i className="ti ti-flame mr-1" aria-hidden="true" />Avalanche — mathematically optimal</div>
            <p className="text-[12px] text-[#E8A030] leading-relaxed">{avalanche ? <><strong>{avalanche.name}</strong> — {avalanche.rate}% p.a. Highest interest rate = most money saved.</> : 'Add debts to see.'}</p>
          </div>
        </>
      )}
    </div>
  )
}
