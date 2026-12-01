import { useId } from 'react'

export type FestiveButtonVariant = 'fairy-lights' | 'pine-wrap' | 'ribbon-bow' | 'snow-cap'

interface BulbDef {
  x: number
  y: number
  rot: number
  tone: 'gold' | 'cream' | 'red' | 'emerald'
  dur: string
  delay: string
}

const FAIRY_BULBS: BulbDef[] = [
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

const TONE_MAP = {
  gold: { body: '#FFD54F', core: '#FFF9C4' },
  cream: { body: '#FFF3CD', core: '#FFFFFF' },
  red: { body: '#FF6B6B', core: '#FFE3E3' },
  emerald: { body: '#34D399', core: '#D1FAE5' },
} as const

export function FestiveButtonDecor({
  variant,
  className = '',
}: {
  variant: FestiveButtonVariant
  className?: string
}) {
  const uid = useId().replace(/:/g, '')

  if (variant === 'fairy-lights') {
    return (
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute -top-[7px] left-2 right-2 flex justify-center overflow-visible z-20 ${className}`}
      >
        <svg viewBox="0 0 320 26" className="w-full h-auto max-h-[24px] overflow-visible" fill="none">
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
          <path
            d="M4,6 Q56,16.5 108,8 Q160,16.5 212,8 Q264,16.5 316,6"
            stroke="#1B3B2B"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          {FAIRY_BULBS.map((b, i) => {
            const colors = TONE_MAP[b.tone]
            return (
              <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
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
                <rect x="-1.6" y="-1.5" width="3.2" height="2.8" rx="0.7" fill="#1B3B2B" />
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
                <ellipse cx="-0.7" cy="4.2" rx="0.75" ry="1.4" fill={colors.core} opacity="0.9" />
              </g>
            )
          })}
        </svg>
      </span>
    )
  }

  if (variant === 'pine-wrap') {
    return (
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute -top-[8px] -left-[3px] -right-[3px] flex justify-between items-start overflow-visible z-20 ${className}`}
      >
        {/* Left spruce bough with jarzebina berries */}
        <svg viewBox="0 0 88 26" className="w-[74px] sm:w-[82px] h-auto overflow-visible" fill="none">
          {/* Pine branch base */}
          <path d="M4,15 Q26,4 68,8" stroke="#143D28" strokeWidth="2.4" strokeLinecap="round" />
          {/* Needles */}
          <path
            d="M10,12 L4,5 M14,10 L10,2 M20,8 L18,1 M26,7 L26,0 M33,6 L36,1 M40,6 L45,2 M48,7 L54,3 M56,7 L63,4 M16,13 L11,20 M24,10 L21,18 M34,9 L33,16 M44,8 L45,15 M55,9 L57,15"
            stroke="#1E5638"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M18,9 L15,3 M29,7 L30,1 M42,7 L46,3 M52,8 L57,4"
            stroke="#348456"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Crimson Polish rowan berries (jarzębina) */}
          <circle cx="22" cy="11" r="3.2" fill="#DC2626" />
          <circle cx="27" cy="13.5" r="2.8" fill="#B91C1C" />
          <circle cx="27" cy="8.5" r="2.7" fill="#EF4444" />
          <circle cx="21.2" cy="10" r="0.9" fill="#FCA5A5" />
          {/* Matte gold micro-bauble */}
          <circle cx="48" cy="12.5" r="3.1" fill="#F59E0B" />
          <circle cx="47" cy="11.5" r="1" fill="#FEF3C7" />
          {/* Tiny star glint */}
          <path
            d="M64,5 L65.2,8.2 L68.5,9.4 L65.2,10.6 L64,13.8 L62.8,10.6 L59.5,9.4 L62.8,8.2 Z"
            fill="#FEF08A"
            className="winter-star-twinkle"
          />
        </svg>

        {/* Right mirrored spruce bough */}
        <svg viewBox="0 0 88 26" className="w-[74px] sm:w-[82px] h-auto overflow-visible scale-x-[-1]" fill="none">
          <path d="M4,15 Q26,4 68,8" stroke="#143D28" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M10,12 L4,5 M14,10 L10,2 M20,8 L18,1 M26,7 L26,0 M33,6 L36,1 M40,6 L45,2 M48,7 L54,3 M56,7 L63,4 M16,13 L11,20 M24,10 L21,18 M34,9 L33,16 M44,8 L45,15 M55,9 L57,15"
            stroke="#1E5638"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M18,9 L15,3 M29,7 L30,1 M42,7 L46,3 M52,8 L57,4"
            stroke="#348456"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="10" r="3.1" fill="#DC2626" />
          <circle cx="29" cy="12.5" r="2.7" fill="#B91C1C" />
          <circle cx="23.2" cy="9" r="0.9" fill="#FCA5A5" />
          <circle cx="46" cy="12" r="3.1" fill="#F59E0B" />
          <circle cx="45" cy="11" r="1" fill="#FEF3C7" />
        </svg>
      </span>
    )
  }

  if (variant === 'snow-cap') {
    return (
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute -top-[5px] left-3 right-3 flex justify-center overflow-visible z-20 ${className}`}
      >
        <svg
          viewBox="0 0 320 14"
          className="w-full h-[12px] overflow-visible drop-shadow-[0_2px_3px_rgba(15,23,42,0.14)]"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M4,6 C22,0 44,1 66,5 C88,9 112,2 142,4 C172,6 196,1 224,4 C252,7 282,1 316,6 C306,10 294,8 282,10 C268,12 252,8 236,10 C216,12 198,7 176,10 C156,13 136,7 114,10 C92,13 72,7 50,10 C32,12 16,9 4,6 Z"
            fill="#FFFFFF"
          />
          <path
            d="M14,7 C38,10 56,7 78,9 C104,11 124,7 152,9 C180,11 206,7 234,9 C262,11 286,8 308,7"
            stroke="#DBEAFE"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    )
  }

  // 'ribbon-bow' for Form Submit CTAs
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none absolute -top-[9px] right-4 overflow-visible z-20 ${className}`}
    >
      <svg viewBox="0 0 64 28" className="w-[56px] h-auto overflow-visible drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]" fill="none">
        {/* Tiny pine sprig behind bow */}
        <path d="M12,13 L4,8 M15,12 L10,5 M18,11 L17,4 M48,13 L56,8 M45,12 L50,5 M42,11 L43,4" stroke="#1E5638" strokeWidth="1.8" strokeLinecap="round" />
        {/* Ribbon tails */}
        <path d="M29,14 L20,25 L25,24 L29,16 Z" fill="#B91C1C" />
        <path d="M35,14 L44,25 L39,24 L35,16 Z" fill="#B91C1C" />
        {/* Bow loops */}
        <path d="M31,12 C22,3 12,6 15,13 C17,17 25,15 31,13 Z" fill="#DC2626" stroke="#FCD34D" strokeWidth="0.9" />
        <path d="M33,12 C42,3 52,6 49,13 C47,17 39,15 33,13 Z" fill="#DC2626" stroke="#FCD34D" strokeWidth="0.9" />
        {/* Center knot */}
        <rect x="28.5" y="9" width="7" height="6.5" rx="2.2" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="0.8" />
      </svg>
    </span>
  )
}
