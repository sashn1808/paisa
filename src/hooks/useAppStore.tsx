'use client'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { CATS } from '@/lib/constants'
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
  pcts: Record<string, number>
  debts: Debt[]
  goals: Goal[]
  setIncome: (v: number) => void
  setPct: (id: string, v: number) => void
  addDebt: (d: Omit<Debt, 'id' | 'owed'>) => void
  removeDebt: (id: number) => void
  addGoal: (g: Omit<Goal, 'id' | 'months'>) => void
  removeGoal: (id: number) => void
  resetExpenses: () => void
  totalPct: number
  savingsPct: number
  healthScore: number
}

const defaultPcts = Object.fromEntries(CATS.map(c => [c.id, c.pct]))

const Ctx = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [income, setIncomeState] = useState(75000)
  const [pcts, setPctsState] = useState<Record<string, number>>(defaultPcts)
  const [debts, setDebts] = useState<Debt[]>([])
  const [goals, setGoals] = useState<Goal[]>([])

  const setIncome = useCallback((v: number) => setIncomeState(v), [])

  const setPct = useCallback((id: string, v: number) => {
    setPctsState(prev => ({ ...prev, [id]: v }))
  }, [])

  const addDebt = useCallback((d: Omit<Debt, 'id' | 'owed'>) => {
    setDebts(prev => [...prev, { ...d, id: Date.now(), owed: Math.max(0, d.total - d.paid) }])
  }, [])

  const removeDebt = useCallback((id: number) => {
    setDebts(prev => prev.filter(d => d.id !== id))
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
  const savingsPct = Math.max(0, 100 - totalPct)
  const healthScore = calcHealthScore(pcts)

  return (
    <Ctx.Provider value={{
      income, pcts, debts, goals,
      setIncome, setPct, addDebt, removeDebt, addGoal, removeGoal, resetExpenses,
      totalPct, savingsPct, healthScore,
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
