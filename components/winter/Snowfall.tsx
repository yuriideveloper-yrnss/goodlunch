'use client'
import { useEffect, useRef, useState } from 'react'

type SpriteKind = 'soft' | 'crystal' | 'star'

interface Snowflake {
  x: number
  y: number
  size: number
  vy: number // px per second
  vxBase: number // px per second
  swayAmp: number // px per second
  swayFreq: number // rad per second
  angle: number
  rotation: number
  rotSpeed: number // rad per second
  opacity: number
  kind: SpriteKind
}

function createSprites(dpr: number) {
  const softSize = 32
  const softCanvas = document.createElement('canvas')
  softCanvas.width = Math.round(softSize * dpr)
  softCanvas.height = Math.round(softSize * dpr)
  const sCtx = softCanvas.getContext('2d')
  if (sCtx) {
    sCtx.scale(dpr, dpr)
    const c = softSize / 2
    const grad = sCtx.createRadialGradient(c, c, 0, c, c, c)
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)')
    grad.addColorStop(0.5, 'rgba(226, 240, 255, 0.78)')
    grad.addColorStop(0.82, 'rgba(147, 197, 253, 0.4)')
    grad.addColorStop(1, 'rgba(147, 197, 253, 0)')
    sCtx.fillStyle = grad
    sCtx.beginPath()
    sCtx.arc(c, c, c, 0, Math.PI * 2)
    sCtx.fill()
  }

  const crystalSize = 40
  const crystalCanvas = document.createElement('canvas')
  crystalCanvas.width = Math.round(crystalSize * dpr)
  crystalCanvas.height = Math.round(crystalSize * dpr)
  const cCtx = crystalCanvas.getContext('2d')
  if (cCtx) {
    cCtx.scale(dpr, dpr)
    const c = crystalSize / 2
    const arm = 15
    cCtx.translate(c, c)
    cCtx.lineCap = 'round'

    const drawBranches = (stroke: string, lw: number, scale: number) => {
      cCtx.strokeStyle = stroke
      cCtx.lineWidth = lw
      for (let i = 0; i < 6; i++) {
        cCtx.save()
        cCtx.rotate((i * Math.PI) / 3)
        cCtx.beginPath()
        cCtx.moveTo(0, 0)
        cCtx.lineTo(0, -arm * scale)
        // Side barbs
        cCtx.moveTo(0, -arm * 0.55 * scale)
        cCtx.lineTo(-3.2 * scale, -arm * 0.78 * scale)
        cCtx.moveTo(0, -arm * 0.55 * scale)
        cCtx.lineTo(3.2 * scale, -arm * 0.78 * scale)
        cCtx.stroke()
        cCtx.restore()
      }
    }

    drawBranches('rgba(125, 179, 235, 0.55)', 2.1, 1.0)
    drawBranches('rgba(255, 255, 255, 0.96)', 1.1, 0.95)
  }

  const starSize = 24
  const starCanvas = document.createElement('canvas')
  starCanvas.width = Math.round(starSize * dpr)
  starCanvas.height = Math.round(starSize * dpr)
  const stCtx = starCanvas.getContext('2d')
  if (stCtx) {
    stCtx.scale(dpr, dpr)
    const c = starSize / 2
    const grad = stCtx.createRadialGradient(c, c, 0, c, c, c)
    grad.addColorStop(0, 'rgba(255, 252, 235, 0.95)')
    grad.addColorStop(0.35, 'rgba(254, 240, 138, 0.45)')
    grad.addColorStop(1, 'rgba(254, 240, 138, 0)')
    stCtx.fillStyle = grad
    stCtx.beginPath()
    stCtx.arc(c, c, c, 0, Math.PI * 2)
    stCtx.fill()

    stCtx.fillStyle = 'rgba(255, 255, 255, 0.96)'
    stCtx.beginPath()
    stCtx.moveTo(c, c - 7)
    stCtx.quadraticCurveTo(c, c, c + 7, c)
    stCtx.quadraticCurveTo(c, c, c, c + 7)
    stCtx.quadraticCurveTo(c, c, c - 7, c)
    stCtx.quadraticCurveTo(c, c, c, c - 7)
    stCtx.closePath()
    stCtx.fill()
  }

  return { softCanvas, crystalCanvas, starCanvas }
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
      const ctx =
        canvas.getContext('2d', { alpha: true, desynchronized: true }) ||
        canvas.getContext('2d')
      if (!ctx) return

      let width = window.innerWidth
      let height = window.innerHeight
      let dpr = Math.min(window.devicePixelRatio || 1, 2)
      let sprites = createSprites(dpr)

      const resize = () => {
        width = window.innerWidth
        height = window.innerHeight
        const nextDpr = Math.min(window.devicePixelRatio || 1, 2)
        if (nextDpr !== dpr) {
          dpr = nextDpr
          sprites = createSprites(dpr)
        }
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
        const maxSize = isMobile ? 9 : width < 1024 ? 10.5 : 12
        const minSize = isMobile ? 4 : 4.5
        const size = minSize + Math.random() * (maxSize - minSize)
        const roll = Math.random()
        const kind: SpriteKind =
          size > (isMobile ? 7.4 : 8.5) && roll < 0.3
            ? 'crystal'
            : roll > 0.91
            ? 'star'
            : 'soft'

        const y = initialSeed
          ? Math.random() < 0.3
            ? Math.random() * height * 0.3
            : -Math.random() * height * 0.65 - 12
          : -size * 2 - Math.random() * 24

        const speedFactor = size / maxSize
        return {
          x: Math.random() * width,
          y,
          size: kind === 'crystal' ? size * 1.35 : kind === 'star' ? size * 1.15 : size,
          vy: 28 + speedFactor * 44 + Math.random() * 12,
          vxBase: (Math.random() - 0.5) * 9,
          swayAmp: 14 + Math.random() * 22,
          swayFreq: 0.72 + Math.random() * 0.9,
          angle: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.85,
          opacity: 0.52 + speedFactor * 0.4,
          kind,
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

      let lastTime = performance.now()
      let paused = document.hidden
      let emaFrameMs = 8.3
      let slowFrames = 0
      let trimmedForPerf = false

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
        const rawDtMs = now - lastTime
        lastTime = now

        // Adaptive performance guard for ultra-low-end devices without ever capping high-Hz screens
        if (!trimmedForPerf && rawDtMs > 0 && rawDtMs < 100) {
          emaFrameMs = emaFrameMs * 0.9 + rawDtMs * 0.1
          if (emaFrameMs > 28) {
            slowFrames++
            if (slowFrames > 45 && flakes.length > 18) {
              flakes = flakes.slice(0, Math.max(16, Math.floor(flakes.length * 0.7)))
              trimmedForPerf = true
            }
          } else {
            slowFrames = 0
          }
        }

        const dtSec = Math.min(Math.max(rawDtMs / 1000, 0.001), 0.05)

        ctx.clearRect(0, 0, width, height)

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i]
          f.angle += f.swayFreq * dtSec
          f.rotation += f.rotSpeed * dtSec
          f.y += f.vy * dtSec
          f.x += (f.vxBase + Math.sin(f.angle) * f.swayAmp) * dtSec

          if (f.y - f.size > height) {
            flakes[i] = createFlake(false)
            continue
          }

          if (f.x < -16) f.x = width + 14
          else if (f.x > width + 16) f.x = -14

          if (f.y + f.size < 0) continue

          const half = f.size / 2
          ctx.globalAlpha = f.opacity

          if (f.kind === 'soft') {
            ctx.drawImage(sprites.softCanvas, f.x - half, f.y - half, f.size, f.size)
          } else {
            const sprite = f.kind === 'crystal' ? sprites.crystalCanvas : sprites.starCanvas
            ctx.save()
            ctx.translate(f.x, f.y)
            ctx.rotate(f.rotation)
            ctx.drawImage(sprite, -half, -half, f.size, f.size)
            ctx.restore()
          }
        }

        ctx.globalAlpha = 1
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
    }, 120)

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
      className={`fixed inset-0 w-full h-full pointer-events-none select-none z-[55] will-change-transform [transform:translateZ(0)] transition-opacity duration-700 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    />
  )
}
