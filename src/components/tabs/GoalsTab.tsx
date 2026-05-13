'use client'
import { useState, useRef, useEffect } from 'react'
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, LineController, Tooltip, Legend, Filler } from 'chart.js'
import { useApp } from '@/hooks/useAppStore'
import { GOAL_DEFAULTS, GOAL_COLORS, GOAL_ICONS } from '@/lib/constants'
import { fmt, fmtL } from '@/lib/utils'
import { SectionEyebrow, EmptyState, AddButton, Field, FieldInput, FieldRow } from '@/components/ui/primitives'

Chart.register(LineElement, PointElement, LinearScale, CategoryScale, LineController, Tooltip, Legend, Filler)

const GOAL_TYPES = [
  { id: 'home',      label: 'Home',      icon: 'home'    },
  { id: 'car',       label: 'Car',       icon: 'car'     },
  { id: 'wedding',   label: 'Wedding',   icon: 'heart'   },
  { id: 'travel',    label: 'Travel',    icon: 'plane'   },
  { id: 'education', label: 'Education', icon: 'school'  },
  { id: 'emergency', label: 'Emergency', icon: 'shield'  },
  { id: 'retire',    label: 'Retire',    icon: 'sunset'  },
  { id: 'custom',    label: 'Custom',    icon: 'star'    },
]

const CAT_BG: Record<string, { bg: string; bd: string; ib: string }> = {
  '#F4845F': { bg: '#FEF3EE', bd: '#FAC4AE', ib: '#FDDDD0' },
  '#5B8FE8': { bg: '#EEF3FD', bd: '#AABFF5', ib: '#D0DCFA' },
  '#E85B7A': { bg: '#FDEEF2', bd: '#F5AABC', ib: '#FAD0DC' },
  '#2E9E72': { bg: '#EBF8F2', bd: '#9ADFC2', ib: '#C5F0DC' },
  '#9B6FDB': { bg: '#F4EFFC', bd: '#C9ADEF', ib: '#E4D8F8' },
  '#E8A030': { bg: '#FDF5E8', bd: '#F0CC88', ib: '#FAE8C0' },
  '#10A8B8': { bg: '#EAF8FA', bd: '#88D8E0', ib: '#C0ECF0' },
  '#A0A0A0': { bg: '#F4F4F4', bd: '#D0D0D0', ib: '#E8E8E8' },
}

export function GoalsTab() {
  const { goals, addGoal, removeGoal } = useApp()
  const [selType, setSelType] = useState('home')
  const [form, setForm] = useState({
    name: GOAL_DEFAULTS.home.name,
    target: GOAL_DEFAULTS.home.target,
    savedSoFar: 150000,
    sip: GOAL_DEFAULTS.home.sip,
    returnRate: 12,
  })

  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartIns = useRef<Chart | null>(null)

  function setType(type: string) {
    setSelType(type)
    const d = GOAL_DEFAULTS[type]
    setForm(f => ({ ...f, name: d.name, target: d.target, sip: d.sip }))
  }

  function handleAdd() {
    if (!form.name || !form.target) return
    addGoal({ ...form, type: selType })
  }

  useEffect(() => {
    if (!goals.length || !chartRef.current) {
      chartIns.current?.destroy(); chartIns.current = null; return
    }
    const maxMo = Math.min(Math.max(...goals.map(g => g.months)), 120)
    const labels = Array.from({ length: Math.floor(maxMo / 12) + 1 }, (_, i) => `Yr ${i}`)
    const datasets = goals.map(g => {
      const r = g.returnRate / 12 / 100
      const pts: number[] = []
      for (let m = 0; m <= Math.min(maxMo, 120); m += 12) {
        let v = g.savedSoFar
        for (let i = 0; i < m; i++) v = v * (1 + r) + g.sip
        pts.push(Math.min(Math.round(v), g.target))
      }
      return { label: g.name, data: pts, borderColor: GOAL_COLORS[g.type] || '#A0A0A0', backgroundColor: 'transparent', tension: 0.4, pointRadius: 3, pointBackgroundColor: GOAL_COLORS[g.type] || '#A0A0A0' }
    })

    if (chartIns.current) {
      chartIns.current.data.labels = labels
      chartIns.current.data.datasets = datasets
      chartIns.current.update()
    } else {
      chartIns.current = new Chart(chartRef.current, {
        type: 'line',
        data: { labels, datasets },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { boxWidth: 10, font: { size: 11 } } }, tooltip: { callbacks: { label: d => ` ${fmtL(d.raw as number)}` } } },
          scales: { y: { ticks: { callback: v => fmtL(v as number) }, grid: { color: 'rgba(240,235,227,.8)' } }, x: { grid: { display: false } } },
        },
      })
    }
  }, [goals])

  return (
    <div className="p-5">
      <SectionEyebrow icon="flag">What are you saving for?</SectionEyebrow>
      <div className="grid grid-cols-4 gap-1.5 mb-5">
        {GOAL_TYPES.map(g => (
          <button key={g.id} onClick={() => setType(g.id)} className={`py-2.5 px-1.5 border-[1.5px] rounded-[11px] text-[11px] font-medium text-center transition-all ${selType === g.id ? 'border-[#F4845F] text-[#F4845F] bg-[#FEF3EE]' : 'border-[#F0EBE3] text-[#8A8078] bg-white hover:border-[#F4845F] hover:text-[#F4845F]'}`}>
            <i className={`ti ti-${g.icon} block text-[19px] mb-1 text-inherit`} aria-hidden="true" />
            {g.label}
          </button>
        ))}
      </div>

      <SectionEyebrow icon="edit">Goal details</SectionEyebrow>
      <div className="border-[1.5px] border-[#F0EBE3] rounded-[13px] p-4 mb-5 bg-[#FDFCFB]">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <Field label="Goal name"><FieldInput value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></Field>
          <Field label="Target amount (₹)"><FieldRow prefix="₹"><FieldInput type="number" value={form.target} onChange={e => setForm(f => ({ ...f, target: +e.target.value }))} /></FieldRow></Field>
          <Field label="Saved so far (₹)"><FieldRow prefix="₹"><FieldInput type="number" value={form.savedSoFar} onChange={e => setForm(f => ({ ...f, savedSoFar: +e.target.value }))} /></FieldRow></Field>
          <Field label="Monthly SIP (₹)"><FieldRow prefix="₹"><FieldInput type="number" value={form.sip} onChange={e => setForm(f => ({ ...f, sip: +e.target.value }))} /></FieldRow></Field>
          <Field label="Expected return (% p.a.)"><FieldInput type="number" value={form.returnRate} step="0.5" onChange={e => setForm(f => ({ ...f, returnRate: +e.target.value }))} /></Field>
          <div className="flex items-end">
            <AddButton onClick={handleAdd}><i className="ti ti-plus mr-1" aria-hidden="true" />Add goal</AddButton>
          </div>
        </div>
      </div>

      {goals.length === 0 ? (
        <EmptyState icon="target">No goals yet. Pick a type above and add one!</EmptyState>
      ) : (
        <>
          <SectionEyebrow icon="list">Your goals</SectionEyebrow>
          <div className="flex flex-col gap-2 mb-5">
            {goals.map(g => {
              const col = GOAL_COLORS[g.type] || '#A0A0A0'
              const ico = GOAL_ICONS[g.type] || 'star'
              const palette = CAT_BG[col] || { bg: '#F4F4F4', bd: '#D0D0D0', ib: '#E8E8E8' }
              const pp = Math.min(100, Math.round(g.savedSoFar / g.target * 100))
              const yrs = Math.floor(g.months / 12)
              const mos = g.months % 12
              const ts  = yrs > 0 ? `${yrs}y ${mos > 0 ? `${mos}m` : ''}` : `${mos}m`
              return (
                <div key={g.id} className="rounded-[13px] p-[0.9rem_1.1rem] border-[1.5px]" style={{ background: palette.bg, borderColor: palette.bd }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-[9px] flex items-center justify-center" style={{ background: palette.ib }}>
                        <i className={`ti ti-${ico} text-[16px]`} style={{ color: col }} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold" style={{ color: col }}>{g.name}</div>
                        <div className="text-[11px] text-[#B0A090]">{fmtL(g.target)} target</div>
                      </div>
                    </div>
                    <button onClick={() => removeGoal(g.id)} className="text-[10px] px-2 py-0.5 rounded-[7px] border border-[rgba(220,60,40,.25)] text-[#C04030] hover:bg-[rgba(220,60,40,.06)] transition-colors">
                      <i className="ti ti-trash" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex gap-4 mb-1.5 flex-wrap">
                    {[['Saved', fmtL(g.savedSoFar)], ['Remaining', fmtL(Math.max(0, g.target - g.savedSoFar))], ['Monthly SIP', fmt(g.sip)], ['Time to goal', ts]].map(([l, v]) => (
                      <div key={l}><div className="text-[10px] text-[#B0A090]">{l}</div><div className="font-serif text-[13px] font-semibold" style={{ color: col }}>{v}</div></div>
                    ))}
                  </div>
                  <div className="h-[5px] bg-[#F0EBE3] rounded-full overflow-hidden mb-1"><div className="h-full rounded-full transition-all duration-300" style={{ width: `${pp}%`, background: col }} /></div>
                  <p className="text-[11px] text-[#B0A090]">{pp}% reached · at {g.returnRate}% p.a.</p>
                </div>
              )
            })}
          </div>

          <SectionEyebrow icon="chart-line">Goal timelines</SectionEyebrow>
          <div className="border-[1.5px] border-[#F0EBE3] rounded-[13px] p-4 bg-[#FDFCFB]">
            <div className="relative w-full h-[180px]">
              <canvas ref={chartRef} role="img" aria-label="Goal savings projection chart">Goal savings over time.</canvas>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
