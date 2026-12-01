'use client'
import { useId } from 'react'

interface HeaderBulb {
  x: number
  y: number
  rot: number
  tone: 'gold' | 'cream' | 'red' | 'emerald'
  dur: string
  delay: string
}

const MOBILE_BULBS: HeaderBulb[] = [
  { x: 26, y: 10.5, rot: 12, tone: 'gold', dur: '2.8s', delay: '0s' },
  { x: 65, y: 13.0, rot: 0, tone: 'red', dur: '3.2s', delay: '0.6s' },
  { x: 104, y: 10.5, rot: -12, tone: 'cream', dur: '2.6s', delay: '1.2s' },
  { x: 156, y: 10.5, rot: 12, tone: 'emerald', dur: '3.4s', delay: '0.4s' },
  { x: 195, y: 13.0, rot: 0, tone: 'gold', dur: '2.7s', delay: '1.7s' },
  { x: 234, y: 10.5, rot: -12, tone: 'red', dur: '3.0s', delay: '0.9s' },
  { x: 286, y: 10.5, rot: 12, tone: 'cream', dur: '2.5s', delay: '1.5s' },
  { x: 325, y: 13.0, rot: 0, tone: 'gold', dur: '3.1s', delay: '0.2s' },
  { x: 364, y: 10.5, rot: -12, tone: 'emerald', dur: '2.9s', delay: '1.1s' },
]

const DESKTOP_BULBS: HeaderBulb[] = Array.from({ length: 24 }, (_, idx) => {
  const segmentWidth = 1440 / 8
  const segIndex = Math.floor(idx / 3)
  const localIdx = idx % 3
  const xBase = segIndex * segmentWidth
  const xOffset = localIdx === 0 ? 44 : localIdx === 1 ? 90 : 136
  const y = localIdx === 1 ? 15.2 : 11.2
  const rot = localIdx === 0 ? 11 : localIdx === 1 ? 0 : -11
  const tones: HeaderBulb['tone'][] = ['gold', 'cream', 'red', 'gold', 'emerald', 'cream']
  return {
    x: xBase + xOffset,
    y,
    rot,
    tone: tones[idx % tones.length],
    dur: `${(2.5 + (idx % 5) * 0.25).toFixed(2)}s`,
    delay: `${((idx * 0.37) % 2.2).toFixed(2)}s`,
  }
})

const TONE_COLORS = {
  gold: { body: '#FFD54F', core: '#FFF9C4' },
  cream: { body: '#FFF3CD', core: '#FFFFFF' },
  red: { body: '#FF6B6B', core: '#FFE3E3' },
  emerald: { body: '#34D399', core: '#D1FAE5' },
} as const

export function HeaderGarland({ scrolled = false }: { scrolled?: boolean }) {
  const uid = useId().replace(/:/g, '')

  const renderDefs = (prefix: string) => (
    <defs>
      <radialGradient id={`${prefix}-gold`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE57F" stopOpacity="0.92" />
        <stop offset="45%" stopColor="#FFB300" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#FFB300" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${prefix}-cream`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
        <stop offset="45%" stopColor="#FFE082" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#FFE082" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${prefix}-red`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF8A80" stopOpacity="0.92" />
        <stop offset="45%" stopColor="#E11D48" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${prefix}-emerald`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.92" />
        <stop offset="45%" stopColor="#10B981" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
      </radialGradient>
    </defs>
  )

  const renderBulb = (b: HeaderBulb, i: number, prefix: string) => {
    const colors = TONE_COLORS[b.tone]
    return (
      <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
        <circle
          cx="0"
          cy="5.5"
          r="7.5"
          fill={`url(#${prefix}-${b.tone})`}
          className="winter-bulb-glow"
          style={
            {
              '--twinkle-duration': b.dur,
              '--twinkle-delay': b.delay,
            } as React.CSSProperties
          }
        />
        <rect x="-1.3" y="-1.5" width="2.6" height="2.4" rx="0.6" fill="#1B3B2B" />
        <path
          d="M0,0.8 C2.1,0.8 2.7,3.4 2.0,5.3 C1.4,6.7 0.6,7.5 0,7.5 C-0.6,7.5 -1.4,6.7 -2.0,5.3 C-2.7,3.4 -2.1,0.8 0,0.8 Z"
          fill={colors.body}
          className="winter-bulb-glow"
          style={
            {
              '--twinkle-duration': b.dur,
              '--twinkle-delay': b.delay,
            } as React.CSSProperties
          }
        />
        <ellipse cx="-0.55" cy="3.4" rx="0.6" ry="1.15" fill={colors.core} opacity="0.88" />
      </g>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute left-0 right-0 top-full overflow-hidden transition-opacity duration-300 ${
        scrolled ? 'opacity-65' : 'opacity-95'
      }`}
    >
      {/* Mobile SVG (3 swags across 390px) */}
      <svg
        viewBox="0 0 390 22"
        className="w-full h-[18px] sm:hidden block overflow-visible"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
      >
        {renderDefs(`${uid}-m`)}
        <path
          d="M0,2 Q65,20 130,2 Q195,20 260,2 Q325,20 390,2"
          stroke="#1B3B2B"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          fill="none"
        />
        {MOBILE_BULBS.map((b, i) => renderBulb(b, i, `${uid}-m`))}
      </svg>

      {/* Desktop SVG (8 swags across 1440px) */}
      <svg
        viewBox="0 0 1440 28"
        className="hidden sm:block w-full h-[24px] overflow-visible"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
      >
        {renderDefs(`${uid}-d`)}
        <path
          d="M0,2 Q90,23 180,2 Q270,23 360,2 Q450,23 540,2 Q630,23 720,2 Q810,23 900,2 Q990,23 1080,2 Q1170,23 1260,2 Q1350,23 1440,2"
          stroke="#1B3B2B"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          fill="none"
        />
        {DESKTOP_BULBS.map((b, i) => renderBulb(b, i, `${uid}-d`))}
      </svg>
    </div>
  )
}
