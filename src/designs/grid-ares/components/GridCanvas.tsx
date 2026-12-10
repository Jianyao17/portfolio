import { useEffect, useRef } from 'react'

const MAX_DPR = 2
const VERTICAL_LINES = 16
const HORIZONTAL_LINES = 18
const PULSE_COLUMNS: readonly number[] = [-9, 4, 11]
const DEFAULT_HORIZON = 0.389
const HORIZON_GLOW_HALF = 10
const MAX_PARALLAX_Y = 4

export const GridCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const vignetteRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas === null) {
      return
    }

    let context: CanvasRenderingContext2D | null
    try {
      context = canvas.getContext('2d')
    } catch {
      context = null
    }
    if (context === null) {
      return
    }
    const ctx = context

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = mediaQuery.matches

    const host = canvas.parentElement ?? canvas
    let width = 0
    let height = 0
    let frame = 0
    let visible = !document.hidden
    let inView = true

    const pointer = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    }

    const clamp = (value: number, min: number, max: number): number =>
      Math.min(Math.max(value, min), max)

    const readHorizon = (): number => {
      const raw = Number.parseFloat(getComputedStyle(canvas).getPropertyValue('--ga-horizon'))
      return Number.isFinite(raw) && raw > 0 && raw < 1 ? raw : DEFAULT_HORIZON
    }

    let horizonRatio = DEFAULT_HORIZON

    const resize = () => {
      const rect = host.getBoundingClientRect()
      width = Math.max(rect.width, 1)
      height = Math.max(rect.height, 1)
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      pointer.x = width / 2
      pointer.y = height / 2
      pointer.targetX = width / 2
      pointer.targetY = height / 2
      horizonRatio = readHorizon()
    }

    const styles = getComputedStyle(canvas)
    const accent = styles.getPropertyValue('--accent').trim()
    const ember = styles.getPropertyValue('--ember').trim()
    const lineColor = accent === '' ? ember : accent
    const glowColor = ember === '' ? accent : ember

    function drawGrid(elapsed: number) {
      const seconds = elapsed / 1000
      pointer.x += (pointer.targetX - pointer.x) * 0.08
      pointer.y += (pointer.targetY - pointer.y) * 0.08

      const offsetX = clamp((pointer.x - width / 2) * 0.02, -10, 10)
      const offsetY = clamp((pointer.y - height / 2) * 0.008, -MAX_PARALLAX_Y, MAX_PARALLAX_Y)

      const horizonY = height * horizonRatio + offsetY

      const vignette = vignetteRef.current
      if (vignette !== null) {
        vignette.style.setProperty('--ga-mx', `${pointer.x}px`)
        vignette.style.setProperty('--ga-my', `${Math.max(pointer.y, horizonY + 8)}px`)
      }

      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2 + offsetX
      const floorHeight = height - horizonY
      if (floorHeight <= 0) {
        return
      }

      ctx.save()
      ctx.lineWidth = 1
      ctx.strokeStyle = lineColor

      for (let row = 1; row <= HORIZONTAL_LINES; row += 1) {
        const ratio = row / HORIZONTAL_LINES
        const y = horizonY + floorHeight * ratio ** 2.2
        ctx.globalAlpha = 0.04 + ratio ** 0.9 * 0.14
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      const spread = width * 0.98
      const lineFade = ctx.createLinearGradient(0, height, 0, horizonY)
      lineFade.addColorStop(0, lineColor)
      lineFade.addColorStop(0.45, lineColor)
      lineFade.addColorStop(1, 'transparent')
      ctx.strokeStyle = lineFade
      ctx.globalAlpha = 0.13
      for (let col = -VERTICAL_LINES; col <= VERTICAL_LINES; col += 1) {
        const baseX = width / 2 + (col / VERTICAL_LINES) * spread
        ctx.beginPath()
        ctx.moveTo(baseX, height)
        ctx.lineTo(centerX, horizonY)
        ctx.stroke()
      }
      ctx.restore()

      ctx.save()
      const horizonGlow = ctx.createLinearGradient(
        0,
        horizonY - HORIZON_GLOW_HALF,
        0,
        horizonY + HORIZON_GLOW_HALF,
      )
      horizonGlow.addColorStop(0, 'transparent')
      horizonGlow.addColorStop(0.5, glowColor)
      horizonGlow.addColorStop(1, 'transparent')
      ctx.globalAlpha = 0.26
      ctx.fillStyle = horizonGlow
      ctx.fillRect(0, horizonY - HORIZON_GLOW_HALF, width, HORIZON_GLOW_HALF * 2)
      ctx.restore()

      if (reduceMotion) {
        return
      }

      const scanProgress = (seconds % 10) / 10
      const scanY = horizonY + floorHeight * scanProgress ** 1.5
      ctx.save()
      const band = ctx.createLinearGradient(0, scanY - 16, 0, scanY + 16)
      band.addColorStop(0, 'transparent')
      band.addColorStop(0.5, glowColor)
      band.addColorStop(1, 'transparent')
      ctx.globalAlpha = 0.05
      ctx.fillStyle = band
      ctx.fillRect(0, scanY - 16, width, 32)
      ctx.restore()

      for (let pulse = 0; pulse < PULSE_COLUMNS.length; pulse += 1) {
        const column = PULSE_COLUMNS[pulse]
        if (column === undefined) {
          continue
        }

        const cycle = 8 + pulse * 2
        const progress = (seconds / cycle + pulse * 0.37) % 1
        const depth = 1 - progress
        if (depth <= 0.02) {
          continue
        }

        const baseX = width / 2 + (column / VERTICAL_LINES) * spread
        const x = centerX + (baseX - centerX) * depth
        const y = horizonY + floorHeight * depth
        const tailDepth = Math.min(depth + 0.06, 1)
        const tailX = centerX + (baseX - centerX) * tailDepth
        const tailY = horizonY + floorHeight * tailDepth

        const pulseGradient = ctx.createLinearGradient(tailX, tailY, x, y)
        pulseGradient.addColorStop(0, 'transparent')
        pulseGradient.addColorStop(1, lineColor)

        ctx.save()
        ctx.globalAlpha = 0.7 - progress * 0.4
        ctx.strokeStyle = pulseGradient
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(x, y)
        ctx.stroke()
        ctx.restore()
      }
    }

    const startTime = performance.now()

    function loop(time: number) {
      if (!visible || !inView) {
        return
      }
      drawGrid(time - startTime)
      frame = window.requestAnimationFrame(loop)
    }

    const handleResize = () => {
      resize()
      if (reduceMotion) {
        drawGrid(0)
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (reduceMotion) {
        return
      }
      const rect = canvas.getBoundingClientRect()
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        return
      }
      pointer.targetX = event.clientX - rect.left
      pointer.targetY = event.clientY - rect.top
    }

    const handleVisibility = () => {
      visible = !document.hidden
      window.cancelAnimationFrame(frame)
      if (visible && !reduceMotion) {
        frame = window.requestAnimationFrame(loop)
      }
    }

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches
      window.cancelAnimationFrame(frame)
      if (reduceMotion) {
        drawGrid(0)
      } else {
        frame = window.requestAnimationFrame(loop)
      }
    }

    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(handleResize)

    const viewObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            const entry = entries[0]
            inView = entry ? entry.isIntersecting : true
            window.cancelAnimationFrame(frame)
            if (inView && visible && !reduceMotion) {
              frame = window.requestAnimationFrame(loop)
            }
          })

    resize()
    if (reduceMotion) {
      drawGrid(0)
    } else {
      frame = window.requestAnimationFrame(loop)
    }

    resizeObserver?.observe(host)
    viewObserver?.observe(host)
    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    mediaQuery.addEventListener('change', handleMotionPreference)

    return () => {
      window.cancelAnimationFrame(frame)
      resizeObserver?.disconnect()
      viewObserver?.disconnect()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('visibilitychange', handleVisibility)
      mediaQuery.removeEventListener('change', handleMotionPreference)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      <div ref={vignetteRef} aria-hidden="true" className="ga-vignette absolute inset-0" />
    </>
  )
}
