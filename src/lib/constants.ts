export interface Category {
  id: string
  name: string
  icon: string
  pct: number
  ideal: number
  max: number
  col: string
  bg: string
  bd: string
  ib: string
  ic: string
}

export const CATS: Category[] = [
  { id:'rent',      name:'Rent',        icon:'building',      pct:30, ideal:30, max:100, col:'#F4845F', bg:'#FEF3EE', bd:'#FAC4AE', ib:'#FDDDD0', ic:'#D4603A' },
  { id:'food',      name:'Food & groceries',  icon:'basket',        pct:15, ideal:15, max:100, col:'#2E9E72', bg:'#EBF8F2', bd:'#9ADFC2', ib:'#C5F0DC', ic:'#1F7A56' },
  { id:'transport', name:'Transport',         icon:'motorbike',     pct:8,  ideal:8,  max:100, col:'#5B8FE8', bg:'#EEF3FD', bd:'#AABFF5', ib:'#D0DCFA', ic:'#3468C8' },
  { id:'bills',     name:'Bills & utilities', icon:'bolt',          pct:5,  ideal:5,  max:100, col:'#9B6FDB', bg:'#F4EFFC', bd:'#C9ADEF', ib:'#E4D8F8', ic:'#7440C0' },
  { id:'health',    name:'Health & meds',     icon:'stethoscope',   pct:4,  ideal:5,  max:100, col:'#E85B7A', bg:'#FDEEF2', bd:'#F5AABC', ib:'#FAD0DC', ic:'#C43060' },
  { id:'mobile',    name:'OTT & mobile',      icon:'device-mobile', pct:3,  ideal:3,  max:100, col:'#10A8B8', bg:'#EAF8FA', bd:'#88D8E0', ib:'#C0ECF0', ic:'#097A86' },
  { id:'dining',    name:'Dining & fun',      icon:'glass-full',    pct:5,  ideal:5,  max:100, col:'#E8A030', bg:'#FDF5E8', bd:'#F0CC88', ib:'#FAE8C0', ic:'#C07818' },
  { id:'shopping',  name:'Shopping',          icon:'shopping-bag',  pct:0,  ideal:5,  max:100, col:'#A0A0A0', bg:'#F4F4F4', bd:'#D0D0D0', ib:'#E8E8E8', ic:'#606060' },
]

export type AgeBracket = '20s' | '30s' | '40s' | '50s'

export const AGE_BRACKETS: { id: AgeBracket; label: string; range: string }[] = [
  { id: '20s', label: '20s', range: '18–29' },
  { id: '30s', label: '30s', range: '30–39' },
  { id: '40s', label: '40s', range: '40–49' },
  { id: '50s', label: '50s', range: '50+' },
]

// Benchmarks: BLS Consumer Expenditure Survey 2024, India HCES 2022-23, ET Money / Zerodha Varsity guidelines
// India middle-class context: food share higher than US, rent lower as % of income, health rises steeply with age
export const AGE_IDEALS: Record<AgeBracket, Record<string, number>> = {
  // 20s: renting, single/couple, modest place — manageable rent, higher fun spend
  '20s': { rent: 28, food: 20, transport: 10, bills: 5, health: 3, mobile: 3, dining: 8, shopping: 6 },
  // 30s: family forming, bigger home/better area — rent pressure peaks, health & food up
  '30s': { rent: 30, food: 20, transport: 8,  bills: 5, health: 5, mobile: 3, dining: 6, shopping: 5 },
  // 40s: income peaks, home likely bought — rent slider falls, health rises sharply
  '40s': { rent: 22, food: 20, transport: 8,  bills: 5, health: 8, mobile: 2, dining: 4, shopping: 3 },
  // 50s: home owned/near paid-off, kids independent — rent minimal, healthcare dominant
  '50s': { rent: 15, food: 20, transport: 6,  bills: 5, health: 12, mobile: 2, dining: 3, shopping: 2 },
}

export const AGE_SAVINGS_TARGET: Record<AgeBracket, number> = {
  '20s': 15, // 50/30/20 baseline — build the habit
  '30s': 22, // family costs up but income up more — push savings
  '40s': 28, // peak earning decade — close the gap on retirement corpus
  '50s': 35, // final sprint — maximize before retirement
}

export const AGE_EQUITY_SPLIT: Record<AgeBracket, number> = {
  '20s': 90, // long horizon — max equity, ride volatility
  '30s': 80, // slight shift as liabilities (home/family) grow
  '40s': 65, // rebalance: more debt funds for stability
  '50s': 50, // capital preservation matters — equal equity/debt
}

export const GURU_META = [
  { init:'RS', name:'Ramit Sethi',    col:'#F4845F', bg:'#FEF3EE', bd:'#FAC4AE' },
  { init:'DR', name:'Dave Ramsey',    col:'#2E9E72', bg:'#EBF8F2', bd:'#9ADFC2' },
  { init:'WB', name:'Warren Buffett', col:'#5B8FE8', bg:'#EEF3FD', bd:'#AABFF5' },
  { init:'SO', name:'Suze Orman',     col:'#9B6FDB', bg:'#F4EFFC', bd:'#C9ADEF' },
  { init:'MH', name:'Morgan Housel',  col:'#E8A030', bg:'#FDF5E8', bd:'#F0CC88' },
]

export const LOAN_DEFAULTS: Record<string, { p: number; r: number; t: number }> = {
  home:      { p: 5000000, r: 8.5,  t: 20 },
  car:       { p: 800000,  r: 9.5,  t: 5  },
  personal:  { p: 500000,  r: 14,   t: 3  },
  education: { p: 1000000, r: 10,   t: 7  },
  gold:      { p: 200000,  r: 9,    t: 2  },
  business:  { p: 2000000, r: 12,   t: 5  },
}

export const GOAL_DEFAULTS: Record<string, { name: string; target: number; sip: number }> = {
  home:      { name: 'Dream home — down payment',   target: 2000000,  sip: 15000 },
  car:       { name: 'New car fund',                target: 800000,   sip: 10000 },
  wedding:   { name: 'Wedding fund',                target: 1500000,  sip: 20000 },
  travel:    { name: 'Europe trip',                 target: 300000,   sip: 8000  },
  education: { name: 'Higher education fund',       target: 1000000,  sip: 12000 },
  emergency: { name: 'Emergency fund — 6 months',   target: 300000,   sip: 10000 },
  retire:    { name: 'Early retirement corpus',     target: 10000000, sip: 25000 },
  custom:    { name: 'My goal',                     target: 500000,   sip: 10000 },
}

export const GOAL_COLORS: Record<string, string> = {
  home:'#F4845F', car:'#5B8FE8', wedding:'#E85B7A', travel:'#2E9E72',
  education:'#9B6FDB', emergency:'#E8A030', retire:'#10A8B8', custom:'#A0A0A0',
}

export const GOAL_ICONS: Record<string, string> = {
  home:'home', car:'car', wedding:'heart', travel:'plane',
  education:'school', emergency:'shield', retire:'sunset', custom:'star',
}

export const DEBT_TYPES: Record<string, { col: string; bg: string; bd: string }> = {
  credit:    { col:'#E85B7A', bg:'#FDEEF2', bd:'#F5AABC' },
  personal:  { col:'#E8A030', bg:'#FDF5E8', bd:'#F0CC88' },
  home:      { col:'#2E9E72', bg:'#EBF8F2', bd:'#9ADFC2' },
  car:       { col:'#5B8FE8', bg:'#EEF3FD', bd:'#AABFF5' },
  education: { col:'#9B6FDB', bg:'#F4EFFC', bd:'#C9ADEF' },
  other:     { col:'#A0A0A0', bg:'#F4F4F4', bd:'#D0D0D0' },
}
