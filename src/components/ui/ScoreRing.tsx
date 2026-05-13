'use client'
import { scoreColor } from '@/lib/utils'

const CIRC = 175.9

export function ScoreRing({ score }: { score: number }) {
  const offset = CIRC - (score / 100) * CIRC
  const color  = scoreColor(score)

  return (
    <div className="text-right">
      <div className="text-[10px] uppercase tracking-[0.14em] text-[#B0A090] mb-1">Health score</div>
      <svg width="70" height="70" viewBox="0 0 70 70" role="img" aria-label={`Health score: ${score} out of 100`}>
        <circle cx="35" cy="35" r="28" fill="none" stroke="#F0EBE3" strokeWidth="5" />
        <circle
          cx="35" cy="35" r="28" fill="none"
          stroke={color} strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          transform="rotate(-90 35 35)"
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.4s' }}
        />
        <text x="35" y="32" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="14" fontWeight="700" fill="#1A1612">{score}</text>
        <text x="35" y="46" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9" fill="#B0A090">/100</text>
      </svg>
    </div>
  )
}
