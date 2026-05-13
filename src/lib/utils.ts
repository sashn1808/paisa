export const fmt = (n: number): string =>
  '₹' + Math.round(n).toLocaleString('en-IN')

export const fmtL = (n: number): string => {
  if (n >= 10000000) return '₹' + (n / 10000000).toFixed(1) + 'Cr'
  if (n >= 100000)   return '₹' + (n / 100000).toFixed(1) + 'L'
  return fmt(n)
}

export const compound = (monthly: number, annualRate: number, years: number): number =>
  Math.round(monthly * ((Math.pow(1 + annualRate / 12, 12 * years) - 1) / (annualRate / 12)) * (1 + annualRate / 12))

export const calcEMI = (principal: number, annualRate: number, years: number): number => {
  const r = annualRate / 12 / 100
  const n = years * 12
  if (r === 0) return Math.round(principal / n)
  return Math.round(principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1))
}

export const calcHealthScore = (pcts: Record<string, number>): number => {
  const total = Object.values(pcts).reduce((a, b) => a + b, 0)
  const savings = Math.max(0, 100 - total)
  let score = 100

  if (total > 80) score -= 30
  else if (total > 70) score -= 15
  else if (total > 60) score -= 5

  if ((pcts.rent ?? 0) > 35) score -= 15
  else if ((pcts.rent ?? 0) > 30) score -= 8

  if ((pcts.dining ?? 0) > 10) score -= 10
  else if ((pcts.dining ?? 0) > 7) score -= 5

  if ((pcts.shopping ?? 0) > 15) score -= 10
  else if ((pcts.shopping ?? 0) > 10) score -= 5

  if (savings < 10) score -= 20
  else if (savings < 20) score -= 10

  if ((pcts.health ?? 0) < 3) score -= 5

  return Math.max(0, Math.min(100, score))
}

export const scoreColor = (score: number): string =>
  score >= 80 ? '#2E9E72' : score >= 60 ? '#E8A030' : '#E85B7A'

export const scoreLabel = (score: number): string =>
  score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Needs work' : 'Critical'
