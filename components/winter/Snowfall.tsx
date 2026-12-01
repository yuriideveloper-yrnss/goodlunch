'use client'
import { useEffect, useRef, useState } from 'react'

interface Snowflake {
  x: number
  y: number
  r: number
  vy: number
  vxBase: number
  swayAmp: number
  swayFreq: number
  angle: number
  rotation: number
  rotSpeed: number
  opacity: number
  isCrystal: boolean
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    let rafId = 0
    let startTimer: ReturnType<typeof setTimeout> | null = null
    let isCancelled = false

    const initSnow = () => {
      if (isCancelled) return
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      let width = window.innerWidth
      let height = window.innerHeight
      let dpr = Math.min(window.devicePixelRatio || 1, 2)

      const resize = () => {
        width = window.innerWidth
        height = window.innerHeight
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = Math.floor(width * dpr)
        canvas.height = Math.floor(height * dpr)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }

      resize()

      const getCountForWidth = (w: number) => {
        if (w < 640) return 26
        if (w < 1024) return 38
        return 54
      }

      const createFlake = (initialSeed: boolean): Snowflake => {
        const isMobile = width < 640
        const maxR = isMobile ? 4.0 : width < 1024 ? 4.5 : 5.2
        const minR = isMobile ? 1.8 : 2.0
        const r = minR + Math.random() * (maxR - minR)
        const isCrystal = r > (isMobile ? 3.2 : 3.7) && Math.random() < 0.35

        // ~30% seeded gently in upper 30% of screen, ~70% starting above top edge
        const y = initialSeed
          ? Math.random() < 0.3
            ? Math.random() * height * 0.3
            : -Math.random() * height * 0.65 - 10
          : -r * 2 - Math.random() * 24

        return {
          x: Math.random() * width,
          y,
          r,
          vy: 0.45 + (r / maxR) * 0.78 + Math.random() * 0.18,
          vxBase: (Math.random() - 0.5) * 0.14,
          swayAmp: 0.25 + Math.random() * 0.45,
          swayFreq: 0.012 + Math.random() * 0.015,
          angle: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.014,
          opacity: 0.48 + (r / maxR) * 0.38,
          isCrystal,
        }
      }

      let flakes: Snowflake[] = Array.from({ length: getCountForWidth(width) }, () =>
        createFlake(true)
      )

      const handleResize = () => {
        const prevWidth = width
        resize()
        const targetCount = getCountForWidth(width)
        if (flakes.length < targetCount) {
          while (flakes.length < targetCount) {
            flakes.push(createFlake(false))
          }
        } else if (flakes.length > targetCount) {
          flakes = flakes.slice(0, targetCount)
        }
        if (prevWidth > 0 && prevWidth !== width) {
          const ratio = width / prevWidth
          for (const f of flakes) {
            f.x = (f.x * ratio) % width
          }
        }
      }

      window.addEventListener('resize', handleResize, { passive: true })

      const drawCrystal = (f: Snowflake) => {
        ctx.save()
        ctx.translate(f.x, f.y)
        ctx.rotate(f.rotation)
        ctx.globalAlpha = f.opacity

        const arm = f.r * 1.35
        // Subtle ice-blue outer stroke for contrast on white/light backgrounds
        ctx.strokeStyle = 'rgba(125, 179, 235, 0.52)'
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        for (let i = 0; i < 3; i++) {
          ctx.beginPath()
          ctx.moveTo(-arm, 0)
          ctx.lineTo(arm, 0)
          ctx.stroke()
          ctx.rotate(Math.PI / 3)
        }

        // Bright crisp white core
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)'
        ctx.lineWidth = 0.9
        for (let i = 0; i < 3; i++) {
          ctx.beginPath()
          ctx.moveTo(-arm * 0.9, 0)
          ctx.lineTo(arm * 0.9, 0)
          ctx.stroke()
          ctx.rotate(Math.PI / 3)
        }

        ctx.restore()
      }

      const drawSoftFlake = (f: Snowflake) => {
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r)
        grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.95, f.opacity + 0.1)})`)
        grad.addColorStop(0.55, `rgba(226, 240, 255, ${f.opacity * 0.72})`)
        grad.addColorStop(0.82, `rgba(147, 197, 253, ${f.opacity * 0.36})`)
        grad.addColorStop(1, 'rgba(147, 197, 253, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }

      let lastTime = performance.now()
      let paused = document.hidden

      const onVisibilityChange = () => {
        paused = document.hidden
        if (!paused) {
          lastTime = performance.now()
          rafId = requestAnimationFrame(tick)
        } else {
          cancelAnimationFrame(rafId)
        }
      }

      document.addEventListener('visibilitychange', onVisibilityChange)

      const tick = (now: number) => {
        if (paused || isCancelled) return
        const dt = Math.min((now - lastTime) / 16.667, 2.5)
        lastTime = now

        ctx.clearRect(0, 0, width, height)

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i]
          f.angle += f.swayFreq * dt
          f.rotation += f.rotSpeed * dt
          f.y += f.vy * dt
          f.x += (f.vxBase + Math.sin(f.angle) * f.swayAmp) * dt

          if (f.y - f.r * 2 > height) {
            flakes[i] = createFlake(false)
            continue
          }

          if (f.x < -12) f.x = width + 10
          else if (f.x > width + 12) f.x = -10

          if (f.y + f.r * 2 < 0) continue

          if (f.isCrystal) {
            drawCrystal(f)
          } else {
            drawSoftFlake(f)
          }
        }

        rafId = requestAnimationFrame(tick)
      }

      setVisible(true)
      rafId = requestAnimationFrame(tick)

      return () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener('resize', handleResize)
        document.removeEventListener('visibilitychange', onVisibilityChange)
      }
    }

    let cleanupInner: (() => void) | undefined
    startTimer = setTimeout(() => {
      cleanupInner = initSnow()
    }, 150)

    return () => {
      isCancelled = true
      if (startTimer) clearTimeout(startTimer)
      cleanupInner?.()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 w-full h-full pointer-events-none select-none z-[55] transition-opacity duration-700 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    />
  )
}
