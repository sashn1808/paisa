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
  { id:'rent',      name:'Rent / EMI',        icon:'building',      pct:30, ideal:30, max:55, col:'#F4845F', bg:'#FEF3EE', bd:'#FAC4AE', ib:'#FDDDD0', ic:'#D4603A' },
  { id:'food',      name:'Food & groceries',  icon:'basket',        pct:15, ideal:15, max:30, col:'#2E9E72', bg:'#EBF8F2', bd:'#9ADFC2', ib:'#C5F0DC', ic:'#1F7A56' },
  { id:'transport', name:'Transport',         icon:'motorbike',     pct:8,  ideal:8,  max:20, col:'#5B8FE8', bg:'#EEF3FD', bd:'#AABFF5', ib:'#D0DCFA', ic:'#3468C8' },
  { id:'bills',     name:'Bills & utilities', icon:'bolt',          pct:5,  ideal:5,  max:15, col:'#9B6FDB', bg:'#F4EFFC', bd:'#C9ADEF', ib:'#E4D8F8', ic:'#7440C0' },
  { id:'health',    name:'Health & meds',     icon:'stethoscope',   pct:4,  ideal:5,  max:15, col:'#E85B7A', bg:'#FDEEF2', bd:'#F5AABC', ib:'#FAD0DC', ic:'#C43060' },
  { id:'mobile',    name:'OTT & mobile',      icon:'device-mobile', pct:3,  ideal:3,  max:10, col:'#10A8B8', bg:'#EAF8FA', bd:'#88D8E0', ib:'#C0ECF0', ic:'#097A86' },
  { id:'dining',    name:'Dining & fun',      icon:'glass-full',    pct:5,  ideal:5,  max:15, col:'#E8A030', bg:'#FDF5E8', bd:'#F0CC88', ib:'#FAE8C0', ic:'#C07818' },
  { id:'shopping',  name:'Shopping',          icon:'shopping-bag',  pct:0,  ideal:5,  max:20, col:'#A0A0A0', bg:'#F4F4F4', bd:'#D0D0D0', ib:'#E8E8E8', ic:'#606060' },
]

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
