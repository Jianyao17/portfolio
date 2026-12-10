import { useEffect, useRef } from 'react'

const SPECK_COUNT = 70
const SPOTLIGHT_SIZE = 520

type Speck = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
}

const createSpecks = (width: number, height: number): Speck[] =>
  Array.from({ length: SPECK_COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 6,
    vy: (Math.random() - 0.5) * 6,
    radius: 0.4 + Math.random() * 1.1,
    alpha: 0.1 + Math.random() * 0.35,
  }))

/**
 * Fixed decorative ground: hairline grid, pointer-following spotlight, drifting
 * dust and grain. It is aria-hidden and never takes pointer events.
 */
export const GroundLayer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const spot = spotRef.current

    if (!canvas || !spot) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = canvas.getContext('2d')
    const dustColor = getComputedStyle(canvas).getPropertyValue('--em-dust').trim()
    const canDraw = context !== null && dustColor !== ''

    let width = window.innerWidth
    let height = window.innerHeight
    let specks: Speck[] = []
    let dustFrame = 0
    let lastTime = 0

    let currentX = width / 2
    let currentY = height * 0.32
    let targetX = currentX
    let targetY = currentY
    let spotFrame = 0

    const drawDust = () => {
      if (!context) {
        return
      }

      context.clearRect(0, 0, width, height)
      context.fillStyle = dustColor

      for (const speck of specks) {
        context.globalAlpha = speck.alpha
        context.beginPath()
        context.arc(speck.x, speck.y, speck.radius, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
    }

    const sizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      specks = createSpecks(width, height)

      if (!context) {
        return
      }

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      if (reducedMotion) {
        drawDust()
      }
    }

    const step = (time: number) => {
      if (!context) {
        return
      }

      if (lastTime === 0) {
        lastTime = time
      }

      const delta = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time

      context.clearRect(0, 0, width, height)
      context.fillStyle = dustColor

      for (const speck of specks) {
        speck.x += speck.vx * delta
        speck.y += speck.vy * delta

        if (speck.x < -4) {
          speck.x = width + 4
        } else if (speck.x > width + 4) {
          speck.x = -4
        }

        if (speck.y < -4) {
          speck.y = height + 4
        } else if (speck.y > height + 4) {
          speck.y = -4
        }

        context.globalAlpha = speck.alpha
        context.beginPath()
        context.arc(speck.x, speck.y, speck.radius, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
      dustFrame = window.requestAnimationFrame(step)
    }

    const placeSpotlight = () => {
      spot.style.transform = `translate3d(${currentX - SPOTLIGHT_SIZE / 2}px, ${
        currentY - SPOTLIGHT_SIZE / 2
      }px, 0)`
    }

    const followPointer = () => {
      currentX += (targetX - currentX) * 0.09
      currentY += (targetY - currentY) * 0.09
      placeSpotlight()

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        spotFrame = window.requestAnimationFrame(followPointer)
      } else {
        spotFrame = 0
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY

      if (spotFrame === 0) {
        spotFrame = window.requestAnimationFrame(followPointer)
      }
    }

    const onVisibilityChange = () => {
      if (!canDraw || reducedMotion) {
        return
      }

      if (document.hidden) {
        window.cancelAnimationFrame(dustFrame)
        dustFrame = 0
      } else if (dustFrame === 0) {
        lastTime = 0
        dustFrame = window.requestAnimationFrame(step)
      }
    }

    const onResize = () => {
      sizeCanvas()

      if (reducedMotion) {
        currentX = width / 2
        currentY = height * 0.32
        placeSpotlight()
      }
    }

    sizeCanvas()
    placeSpotlight()

    if (canDraw && !reducedMotion) {
      dustFrame = window.requestAnimationFrame(step)
    }

    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.cancelAnimationFrame(dustFrame)
      window.cancelAnimationFrame(spotFrame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  return (
    <div aria-hidden="true" className="em-ground pointer-events-none fixed inset-0 -z-10">
      <div className="em-grid absolute inset-0" />
      <div className="em-haze absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div ref={spotRef} className="em-spotlight absolute top-0 left-0" />
      <div className="em-grain absolute inset-0" />
    </div>
  )
}
