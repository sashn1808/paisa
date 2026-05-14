'use client'
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { CATS, AGE_IDEALS, AGE_SAVINGS_TARGET, type AgeBracket } from '@/lib/constants'
import { calcHealthScore } from '@/lib/utils'

export interface Debt {
  id: number
  name: string
  type: string
  total: number
  rate: number
  minpay: number
  paid: number
  owed: number
}

export interface SavedEmi {
  id: number
  name: string
  type: string
  emi: number
  principal: number
  rate: number
  tenure: number
}

export interface Goal {
  id: number
  name: string
  type: string
  target: number
  savedSoFar: number
  sip: number
  returnRate: number
  months: number
}

interface AppState {
  income: number
  age: AgeBracket
  pcts: Record<string, number>
  debts: Debt[]
  goals: Goal[]
  emis: SavedEmi[]
  setIncome: (v: number) => void
  setAge: (v: AgeBracket) => void
  setPct: (id: string, v: number) => void
  addDebt: (d: Omit<Debt, 'id' | 'owed'>) => void
  removeDebt: (id: number) => void
  addGoal: (g: Omit<Goal, 'id' | 'months'>) => void
  removeGoal: (id: number) => void
  addEmi: (e: Omit<SavedEmi, 'id'>) => void
  removeEmi: (id: number) => void
  resetExpenses: () => void
  totalPct: number
  savingsPct: number
  healthScore: number
  ideals: Record<string, number>
  savingsTarget: number
  emiMonthly: number
  debtMonthly: number
  fullSpendPct: number
}

const STORAGE_KEY = 'paisa-state'
const defaultPcts = Object.fromEntries(CATS.map(c => [c.id, c.pct]))

function loadSaved() {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

const Ctx = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [income, setIncomeState] = useState(75000)
  const [age, setAgeState] = useState<AgeBracket>('20s')
  const [pcts, setPctsState] = useState<Record<string, number>>(defaultPcts)
  const [debts, setDebts] = useState<Debt[]>([])
  const [emis, setEmis] = useState<SavedEmi[]>([])
  const [goals, setGoals] = useState<Goal[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const s = loadSaved()
    if (s) {
      if (s.income != null) setIncomeState(s.income)
      if (s.age) setAgeState(s.age)
      if (s.pcts) setPctsState(s.pcts)
      if (s.debts) setDebts(s.debts)
      if (s.emis) setEmis(s.emis)
      if (s.goals) setGoals(s.goals)
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ income, age, pcts, debts, emis, goals }))
    } catch {}
  }, [income, age, pcts, debts, emis, goals, hydrated])

  const setIncome = useCallback((v: number) => setIncomeState(v), [])
  const setAge = useCallback((v: AgeBracket) => setAgeState(v), [])

  const setPct = useCallback((id: string, v: number) => {
    setPctsState(prev => ({ ...prev, [id]: v }))
  }, [])

  const addDebt = useCallback((d: Omit<Debt, 'id' | 'owed'>) => {
    setDebts(prev => [...prev, { ...d, id: Date.now(), owed: Math.max(0, d.total - d.paid) }])
  }, [])

  const removeDebt = useCallback((id: number) => {
    setDebts(prev => prev.filter(d => d.id !== id))
  }, [])

  const addEmi = useCallback((e: Omit<SavedEmi, 'id'>) => {
    setEmis(prev => [...prev, { ...e, id: Date.now() }])
  }, [])

  const removeEmi = useCallback((id: number) => {
    setEmis(prev => prev.filter(e => e.id !== id))
  }, [])

  const addGoal = useCallback((g: Omit<Goal, 'id' | 'months'>) => {
    const r = g.returnRate / 12 / 100
    const rem = g.target - g.savedSoFar
    const months = r > 0 && g.sip > 0
      ? Math.ceil(Math.log(1 + (rem * r) / g.sip) / Math.log(1 + r))
      : g.sip > 0 ? Math.ceil(rem / g.sip) : 999
    setGoals(prev => [...prev, { ...g, id: Date.now(), months }])
  }, [])

  const removeGoal = useCallback((id: number) => {
    setGoals(prev => prev.filter(g => g.id !== id))
  }, [])

  const resetExpenses = useCallback(() => {
    setIncomeState(75000)
    setPctsState(defaultPcts)
  }, [])

  const totalPct = Object.values(pcts).reduce((a, b) => a + b, 0)
  const emiMonthly = emis.reduce((a, e) => a + e.emi, 0)
  const debtMonthly = debts.reduce((a, d) => a + d.minpay, 0)
  const obligationPct = income > 0 ? Math.round((emiMonthly + debtMonthly) / income * 100) : 0
  const fullSpendPct = totalPct + obligationPct
  const savingsPct = Math.max(0, 100 - fullSpendPct)
  const ideals = AGE_IDEALS[age]
  const savingsTarget = AGE_SAVINGS_TARGET[age]
  const healthScore = calcHealthScore(pcts, ideals, savingsTarget, obligationPct)

  return (
    <Ctx.Provider value={{
      income, age, pcts, debts, goals, emis,
      setIncome, setAge, setPct, addDebt, removeDebt, addGoal, removeGoal, addEmi, removeEmi, resetExpenses,
      totalPct, savingsPct, healthScore, ideals, savingsTarget, emiMonthly, debtMonthly, fullSpendPct,
    }}>
      {children}
    </Ctx.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
