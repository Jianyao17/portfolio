import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

import { useTheme } from '@/lib/theme'

type Star = {
  x: number
  y: number
  readonly depth: number
  /** Drift velocity in pixels per second, already scaled by depth. */
  readonly driftX: number
  readonly driftY: number
  readonly radius: number
  readonly alpha: number
  readonly phase: number
  readonly speed: number
}

type ShootingStar = {
  x: number
  y: number
  readonly vx: number
  readonly vy: number
  life: number
  readonly maxLife: number
}

const STAR_COUNT_DARK = 110
const STAR_COUNT_LIGHT = 65
const TWO_PI = Math.PI * 2
const CONSTELLATION_RADIUS = 400
const CONSTELLATION_LIMIT = 4
const CONSTELLATION_ALPHA_DARK = 0.22
const CONSTELLATION_ALPHA_LIGHT = 0.14
const FIRST_SHOOTING_MIN = 12000
const FIRST_SHOOTING_SPREAD = 9000
/** Slow diagonal drift: roughly 2–8 px/s before depth scaling. */
const DRIFT_MIN = 2
const DRIFT_RANGE = 6
const DRIFT_ANGLE = -0.3
const DRIFT_JITTER = 0.22
/** Deepest stars shift at most this far with the pointer. */
const PARALLAX_MAX = 11
const PARALLAX_EASE = 0.06
/** 30fps is indistinguishable for slow-drifting stars and halves GPU work during scroll. */
const FRAME_INTERVAL_MS = 1000 / 30

const wrapUnit = (value: number) => ((value % 1) + 1) % 1

const createStars = (count: number, isDark: boolean): Star[] =>
  Array.from({ length: count }, () => {
    const depth = 0.3 + Math.random() * 0.7
    const driftSpeed = (DRIFT_MIN + Math.random() * DRIFT_RANGE) * depth
    const driftAngle = DRIFT_ANGLE + (Math.random() - 0.5) * 2 * DRIFT_JITTER

    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      driftX: Math.cos(driftAngle) * driftSpeed,
      driftY: Math.sin(driftAngle) * driftSpeed,
      radius: isDark ? 0.5 + Math.random() * 1.2 : 0.7 + Math.random() * 1.25,
      alpha: isDark ? 0.25 + Math.random() * 0.6 : 0.22 + Math.random() * 0.3,
      phase: Math.random() * TWO_PI,
      speed: TWO_PI / (8 + Math.random() * 6),
    }
  })

const getContext = (canvas: HTMLCanvasElement): CanvasRenderingContext2D | null => {
  try {
    return canvas.getContext('2d')
  } catch {
    return null
  }
}

/**
 * Decorative sky layer: night stars in dark mode and sunlit celestial motes
 * over parchment in light mode. Fixed behind the content, aria-hidden and
 * non-interactive. Colours are read from the variant tokens; nothing is
 * hardcoded here.
 */
export const Starfield = () => {
  const { isDark } = useTheme()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const chartOffsetY = useTransform(scrollY, [0, 700], [0, 48])

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    if (canvas === null) {
      return
    }

    if (!('CanvasRenderingContext2D' in window)) {
      return
    }

    const context = getContext(canvas)
    if (context === null) {
      return
    }

    const styles = window.getComputedStyle(canvas)
    const starColor = isDark
      ? styles.getPropertyValue('--fg').trim()
      : styles.getPropertyValue('--chart-ink').trim() ||
        styles.getPropertyValue('--gold-ink').trim()
    const lineColor = styles.getPropertyValue('--gold').trim() || starColor
    if (starColor === '') {
      return
    }

    const stars = createStars(isDark ? STAR_COUNT_DARK : STAR_COUNT_LIGHT, isDark)
    const constellationAlpha = isDark ? CONSTELLATION_ALPHA_DARK : CONSTELLATION_ALPHA_LIGHT
    const pointer = { x: 0, y: 0, active: false }
    const parallax = { x: 0, y: 0 }
    let width = 1
    let height = 1
    let rafId = 0
    let lastTime = 0
    let shooting: ShootingStar | null = null
    let nextShootingAt = 0

    const drawnX = (star: Star) => star.x * width + parallax.x * star.depth
    const drawnY = (star: Star) => star.y * height + parallax.y * star.depth

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(rect.width, 1)
      height = Math.max(rect.height, 1)
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)

      drawStatic()
    }

    const drawStars = (seconds: number, animated: boolean) => {
      context.fillStyle = starColor
      for (const star of stars) {
        const twinkle = animated ? 0.6 + 0.4 * Math.sin(seconds * star.speed + star.phase) : 1
        context.globalAlpha = star.alpha * twinkle
        context.beginPath()
        context.arc(drawnX(star), drawnY(star), star.radius, 0, TWO_PI)
        context.fill()
      }
      context.globalAlpha = 1
    }

    const drawConstellation = () => {
      if (!pointer.active) {
        return
      }

      const nearest = stars
        .map((star) => {
          const dx = drawnX(star) - pointer.x
          const dy = drawnY(star) - pointer.y
          return { star, distance: Math.hypot(dx, dy) }
        })
        .filter((item) => item.distance <= CONSTELLATION_RADIUS)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, CONSTELLATION_LIMIT)
        .map((item) => item.star)

      const first = nearest[0]
      if (first === undefined || nearest.length < 2) {
        return
      }

      context.globalAlpha = constellationAlpha
      context.strokeStyle = lineColor
      context.lineWidth = 0.6
      context.beginPath()
      context.moveTo(drawnX(first), drawnY(first))
      for (let index = 1; index < nearest.length; index += 1) {
        const star = nearest[index]
        if (star !== undefined) {
          context.lineTo(drawnX(star), drawnY(star))
        }
      }
      context.stroke()
      context.globalAlpha = 1
    }

    const spawnShooting = (now: number) => {
      if (now < nextShootingAt) {
        return
      }

      const origin = stars[Math.floor(Math.random() * stars.length)]

      shooting = {
        x: origin === undefined ? width * 0.75 : drawnX(origin),
        y: origin === undefined ? height * 0.15 : drawnY(origin),
        vx: -(0.16 + Math.random() * 0.12),
        vy: 0.08 + Math.random() * 0.06,
        life: 0,
        maxLife: 900 + Math.random() * 400,
      }
      nextShootingAt = now + FIRST_SHOOTING_MIN + Math.random() * FIRST_SHOOTING_SPREAD
    }

    const drawShooting = (delta: number) => {
      if (shooting === null) {
        return
      }

      shooting.life += delta
      if (shooting.life >= shooting.maxLife) {
        shooting = null
        return
      }

      shooting.x += shooting.vx * delta
      shooting.y += shooting.vy * delta
      const fade = Math.sin((shooting.life / shooting.maxLife) * Math.PI)

      context.globalAlpha = 0.7 * fade
      context.strokeStyle = starColor
      context.lineWidth = 1.1
      context.beginPath()
      context.moveTo(shooting.x, shooting.y)
      context.lineTo(shooting.x - shooting.vx * 90, shooting.y - shooting.vy * 90)
      context.stroke()
      context.globalAlpha = 1
    }

    const step = (delta: number) => {
      for (const star of stars) {
        star.x = wrapUnit(star.x + (star.driftX * delta) / 1000 / width)
        star.y = wrapUnit(star.y + (star.driftY * delta) / 1000 / height)
      }

      const targetX = pointer.active ? (pointer.x / width - 0.5) * 2 * PARALLAX_MAX : 0
      const targetY = pointer.active ? (pointer.y / height - 0.5) * 2 * PARALLAX_MAX : 0
      const ease = 1 - Math.pow(1 - PARALLAX_EASE, delta / 16.67)
      parallax.x += (targetX - parallax.x) * ease
      parallax.y += (targetY - parallax.y) * ease
    }

    const drawFrame = (now: number) => {
      rafId = window.requestAnimationFrame(drawFrame)

      if (lastTime !== 0 && now - lastTime < FRAME_INTERVAL_MS) {
        return
      }

      const delta = lastTime === 0 ? 16 : Math.min(now - lastTime, 64)
      lastTime = now

      step(delta)
      context.clearRect(0, 0, width, height)
      drawStars(now * 0.001, true)
      drawConstellation()
      if (isDark) {
        spawnShooting(now)
        drawShooting(delta)
      }
    }

    const start = () => {
      if (rafId !== 0) {
        return
      }
      lastTime = 0
      rafId = window.requestAnimationFrame(drawFrame)
    }

    const stop = () => {
      if (rafId === 0) {
        return
      }
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }

    const drawStatic = () => {
      context.clearRect(0, 0, width, height)
      drawStars(0, false)
    }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }

    const handlePointerReset = () => {
      pointer.active = false
    }

    const handleVisibility = () => {
      if (document.hidden) {
        stop()
      } else {
        start()
      }
    }

    resize()
    window.addEventListener('resize', resize)

    if (!reduceMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('blur', handlePointerReset)
      document.addEventListener('pointerleave', handlePointerReset)
      document.addEventListener('visibilitychange', handleVisibility)
      nextShootingAt = window.performance.now() + FIRST_SHOOTING_MIN
      start()
    }

    return () => {
      stop()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('blur', handlePointerReset)
      document.removeEventListener('pointerleave', handlePointerReset)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [isDark, reduceMotion])

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden will-change-transform contain-strict"
      >
        <div className="sw-ground absolute inset-0" />
        {!isDark && (
          <>
            <div className="sw-grain absolute inset-0" />
            <div className="sw-astrolabe absolute inset-0" />
          </>
        )}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
      {/* Page-wide constellation band: it scrolls with the hero, so its mask can
          fade it out below the hero instead of pinning it to the viewport. The
          frame clips the part that runs off the right edge (no sideways scroll). */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: chartOffsetY }}
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[46rem] overflow-hidden"
      >
        <div className="sw-chart" />
      </motion.div>
    </>
  )
}
