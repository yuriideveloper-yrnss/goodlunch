import { useId } from 'react'

interface BulbDef {
  x: number
  y: number
  rot: number
  tone: 'gold' | 'cream' | 'red' | 'emerald'
  dur: string
  delay: string
}

const WIDE_BULBS: BulbDef[] = [
  { x: 26, y: 10.5, rot: 14, tone: 'gold', dur: '2.6s', delay: '0.1s' },
  { x: 60, y: 12.2, rot: -8, tone: 'red', dur: '3.1s', delay: '0.8s' },
  { x: 94, y: 9.2, rot: -15, tone: 'cream', dur: '2.4s', delay: '1.4s' },
  { x: 128, y: 11.4, rot: 10, tone: 'emerald', dur: '3.3s', delay: '0.4s' },
  { x: 162, y: 13.0, rot: 0, tone: 'gold', dur: '2.7s', delay: '1.9s' },
  { x: 196, y: 11.2, rot: -10, tone: 'cream', dur: '2.9s', delay: '0.6s' },
  { x: 230, y: 9.3, rot: 14, tone: 'red', dur: '3.2s', delay: '1.2s' },
  { x: 264, y: 12.2, rot: 8, tone: 'gold', dur: '2.5s', delay: '2.0s' },
  { x: 296, y: 10.2, rot: -14, tone: 'emerald', dur: '3.0s', delay: '0.3s' },
]

const COMPACT_BULBS: BulbDef[] = [
  { x: 22, y: 10.2, rot: 13, tone: 'gold', dur: '2.5s', delay: '0.2s' },
  { x: 54, y: 12.2, rot: -6, tone: 'red', dur: '3.1s', delay: '1.1s' },
  { x: 88, y: 9.3, rot: -12, tone: 'cream', dur: '2.7s', delay: '0.5s' },
  { x: 122, y: 11.6, rot: 10, tone: 'emerald', dur: '3.3s', delay: '1.6s' },
  { x: 156, y: 12.0, rot: -7, tone: 'gold', dur: '2.4s', delay: '0.9s' },
  { x: 188, y: 9.8, rot: -13, tone: 'cream', dur: '2.9s', delay: '1.9s' },
]

const TONE_MAP = {
  gold: { body: '#FFD54F', core: '#FFF9C4' },
  cream: { body: '#FFF3CD', core: '#FFFFFF' },
  red: { body: '#FF6B6B', core: '#FFE3E3' },
  emerald: { body: '#34D399', core: '#D1FAE5' },
} as const

export function ButtonGarland({
  variant = 'wide',
  className = '',
}: {
  variant?: 'wide' | 'compact'
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const isCompact = variant === 'compact'
  const bulbs = isCompact ? COMPACT_BULBS : WIDE_BULBS
  const viewBox = isCompact ? '0 0 210 24' : '0 0 320 26'
  const cordPath = isCompact
    ? 'M4,6 Q52,16 105,7.5 Q158,16 206,6'
    : 'M4,6 Q56,16.5 108,8 Q160,16.5 212,8 Q264,16.5 316,6'

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none absolute -top-[7px] left-2 right-2 flex justify-center overflow-visible z-20 ${className}`}
    >
      <svg
        viewBox={viewBox}
        className="w-full h-auto max-h-[24px] overflow-visible"
        fill="none"
      >
        <defs>
          <radialGradient id={`${uid}-gold`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE57F" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FFB300" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFB300" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-cream`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FFE082" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFE082" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-red`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF8A80" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#E11D48" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-emerald`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#10B981" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Evergreen / dark wire cord */}
        <path
          d={cordPath}
          stroke="#1B3B2B"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Fairy light bulbs */}
        {bulbs.map((b, i) => {
          const colors = TONE_MAP[b.tone]
          return (
            <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
              {/* Glow halo */}
              <circle
                cx="0"
                cy="6"
                r="8.5"
                fill={`url(#${uid}-${b.tone})`}
                className="winter-bulb-glow"
                style={
                  {
                    '--twinkle-duration': b.dur,
                    '--twinkle-delay': b.delay,
                  } as React.CSSProperties
                }
              />
              {/* Socket */}
              <rect
                x="-1.6"
                y="-1.5"
                width="3.2"
                height="2.8"
                rx="0.7"
                fill="#1B3B2B"
              />
              {/* Teardrop glass bulb */}
              <path
                d="M0,1 C2.6,1 3.3,4.1 2.4,6.4 C1.7,8.1 0.8,9 0,9 C-0.8,9 -1.7,8.1 -2.4,6.4 C-3.3,4.1 -2.6,1 0,1 Z"
                fill={colors.body}
                className="winter-bulb-glow"
                style={
                  {
                    '--twinkle-duration': b.dur,
                    '--twinkle-delay': b.delay,
                  } as React.CSSProperties
                }
              />
              {/* Specular highlight */}
              <ellipse cx="-0.7" cy="4.2" rx="0.75" ry="1.4" fill={colors.core} opacity="0.9" />
            </g>
          )
        })}
      </svg>
    </span>
  )
}
