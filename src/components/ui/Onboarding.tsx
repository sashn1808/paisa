'use client'
import { useState, useEffect } from 'react'

const STEPS = [
  {
    icon: 'currency-rupee',
    title: 'Enter your salary',
    desc: 'Tap the big number at the top to type your monthly take-home. Everything updates live.',
  },
  {
    icon: 'user',
    title: 'Pick your age bracket',
    desc: 'Ideal budgets shift with life stage. Your 20s advice is different from your 40s.',
  },
  {
    icon: 'adjustments-horizontal',
    title: 'Drag to adjust spending',
    desc: 'Slide each category to match your real spending. Health score, guru advice, and projections update instantly.',
  },
]

const STORAGE_KEY = 'paisa-onboarded'

export function Onboarding() {
  const [step, setStep] = useState(0)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem(STORAGE_KEY)) {
      setShow(true)
    }
  }, [])

  if (!show) return null

  function finish() {
    localStorage.setItem(STORAGE_KEY, '1')
    setShow(false)
  }

  function next() {
    if (step < STEPS.length - 1) setStep(step + 1)
    else finish()
  }

  const s = STEPS[step]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-6">
      <div className="bg-white rounded-[20px] max-w-[340px] w-full p-6 shadow-xl text-center">
        <div className="w-[56px] h-[56px] rounded-full bg-[#FEF3EE] flex items-center justify-center mx-auto mb-4">
          <i className={`ti ti-${s.icon} text-[24px] text-[#F4845F]`} aria-hidden="true" />
        </div>
        <div className="font-serif text-[20px] font-bold text-[#1A1612] mb-2">{s.title}</div>
        <p className="text-[13px] text-[#8A8078] leading-relaxed mb-5">{s.desc}</p>

        <div className="flex items-center gap-1.5 justify-center mb-4">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-[5px] rounded-full transition-all duration-300 ${
                i === step ? 'w-6 bg-[#F4845F]' : 'w-[5px] bg-[#F0EBE3]'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={finish}
            className="flex-1 py-2.5 rounded-[10px] text-[13px] font-medium text-[#B0A090] bg-[#F5F0EB] hover:bg-[#EDE6DD] transition-colors"
          >
            Skip
          </button>
          <button
            onClick={next}
            className="flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold text-white bg-[#F4845F] hover:opacity-90 transition-opacity"
          >
            {step < STEPS.length - 1 ? 'Next' : "Let's go"}
          </button>
        </div>
      </div>
    </div>
  )
}
