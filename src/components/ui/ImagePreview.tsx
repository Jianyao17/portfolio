import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { cn } from '@/lib/cn'
import { lockBodyScroll } from '@/lib/scroll-lock'
import { useLocale } from '@/i18n/locales'

type ImagePreviewProps = {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
  readonly className?: string
  readonly triggerClassName?: string
  readonly loading?: 'eager' | 'lazy'
}

type LightboxProps = {
  readonly src: string
  readonly alt: string
  readonly onClose: () => void
}

const MOTION_DURATION = 0.2
const MIN_SCALE = 1
const MAX_SCALE = 3
const DOUBLE_TAP_SCALE = 2
const DOUBLE_TAP_DELAY_MS = 300
const TAP_MOVE_THRESHOLD_PX = 10

type Point = {
  readonly x: number
  readonly y: number
}

type TransformState = {
  readonly scale: number
  readonly x: number
  readonly y: number
}

const INITIAL_TRANSFORM: TransformState = { scale: MIN_SCALE, x: 0, y: 0 }

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const getDistance = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y)

const getMidpoint = (a: Point, b: Point): Point => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
})

const clampTransform = (
  next: TransformState,
  img: HTMLImageElement | null,
  container: HTMLDivElement | null,
): TransformState => {
  const scale = clamp(next.scale, MIN_SCALE, MAX_SCALE)
  if (scale <= MIN_SCALE + 0.01) {
    return INITIAL_TRANSFORM
  }

  if (!img || !container) {
    return { scale, x: next.x, y: next.y }
  }

  const maxX = Math.max(0, (img.offsetWidth * scale - container.clientWidth) / 2)
  const maxY = Math.max(0, (img.offsetHeight * scale - container.clientHeight) / 2)

  return {
    scale,
    x: clamp(next.x, -maxX, maxX),
    y: clamp(next.y, -maxY, maxY),
  }
}

const computeZoomAtPoint = (
  prev: TransformState,
  nextScale: number,
  clientX: number,
  clientY: number,
  container: HTMLDivElement | null,
): TransformState => {
  if (!container) {
    return { scale: nextScale, x: 0, y: 0 }
  }

  const rect = container.getBoundingClientRect()
  const dx = clientX - (rect.left + rect.width / 2)
  const dy = clientY - (rect.top + rect.height / 2)
  const ratio = clamp(nextScale, MIN_SCALE, MAX_SCALE) / prev.scale

  return {
    scale: nextScale,
    x: prev.x * ratio + dx * (1 - ratio),
    y: prev.y * ratio + dy * (1 - ratio),
  }
}

const Lightbox = ({ src, alt, onClose }: LightboxProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const [transform, setTransform] = useState<TransformState>(INITIAL_TRANSFORM)
  const [isDragging, setIsDragging] = useState(false)
  const [animateTransform, setAnimateTransform] = useState(false)

  const transformRef = useRef<TransformState>(INITIAL_TRANSFORM)
  const pointersRef = useRef<Map<number, Point>>(new Map())
  const pinchRef = useRef<{ dist: number; mid: Point } | null>(null)
  const panStartRef = useRef<{ pointer: Point; offset: Point; moved: boolean } | null>(null)
  const lastTapRef = useRef<{ time: number; point: Point } | null>(null)

  const duration = reduceMotion ? 0 : MOTION_DURATION

  const commitTransform = (next: TransformState, smooth = false) => {
    const clamped = clampTransform(next, imgRef.current, containerRef.current)
    transformRef.current = clamped
    setAnimateTransform(smooth && !reduceMotion)
    setTransform(clamped)
  }

  const zoomAtPoint = (nextScale: number, clientX: number, clientY: number, smooth = false) => {
    const next = computeZoomAtPoint(
      transformRef.current,
      nextScale,
      clientX,
      clientY,
      containerRef.current,
    )
    commitTransform(next, smooth)
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return
      }

      // Capture phase + stopPropagation: Escape closes the preview first and
      // leaves an open project dialog untouched.
      event.stopPropagation()
      onClose()
    }
    const releaseScroll = lockBodyScroll()

    document.addEventListener('keydown', handleKeyDown, true)
    closeRef.current?.focus()

    return () => {
      releaseScroll()
      document.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [onClose])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const factor = Math.exp(-event.deltaY * 0.002)
      const nextScale = transformRef.current.scale * factor
      const next = computeZoomAtPoint(
        transformRef.current,
        nextScale,
        event.clientX,
        event.clientY,
        container,
      )
      const clamped = clampTransform(next, imgRef.current, container)
      transformRef.current = clamped
      setAnimateTransform(false)
      setTransform(clamped)
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [])

  const handlePointerDown = (event: React.PointerEvent<HTMLImageElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return

    event.currentTarget.setPointerCapture?.(event.pointerId)
    const point = { x: event.clientX, y: event.clientY }
    pointersRef.current.set(event.pointerId, point)

    if (pointersRef.current.size === 2) {
      const [first, second] = Array.from(pointersRef.current.values())
      if (first && second) {
        pinchRef.current = {
          dist: getDistance(first, second),
          mid: getMidpoint(first, second),
        }
      }
      panStartRef.current = null
      setIsDragging(false)
      return
    }

    if (pointersRef.current.size === 1) {
      const current = transformRef.current
      panStartRef.current = {
        pointer: point,
        offset: { x: current.x, y: current.y },
        moved: false,
      }
      if (current.scale > MIN_SCALE) {
        setIsDragging(true)
      }
    }
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLImageElement>) => {
    if (!pointersRef.current.has(event.pointerId)) return
    const point = { x: event.clientX, y: event.clientY }
    pointersRef.current.set(event.pointerId, point)

    if (pointersRef.current.size === 2 && pinchRef.current) {
      const [first, second] = Array.from(pointersRef.current.values())
      if (!first || !second) return

      const dist = getDistance(first, second)
      const mid = getMidpoint(first, second)
      const prevPinch = pinchRef.current

      if (prevPinch.dist > 0) {
        const prev = transformRef.current
        const nextScale = clamp(prev.scale * (dist / prevPinch.dist), MIN_SCALE, MAX_SCALE)
        const container = containerRef.current
        if (container) {
          const rect = container.getBoundingClientRect()
          const dx = mid.x - (rect.left + rect.width / 2)
          const dy = mid.y - (rect.top + rect.height / 2)
          const ratio = nextScale / prev.scale
          commitTransform({
            scale: nextScale,
            x: prev.x * ratio + dx * (1 - ratio) + (mid.x - prevPinch.mid.x),
            y: prev.y * ratio + dy * (1 - ratio) + (mid.y - prevPinch.mid.y),
          })
        }
      }

      pinchRef.current = { dist, mid }
      return
    }

    if (pointersRef.current.size === 1 && panStartRef.current) {
      const dx = point.x - panStartRef.current.pointer.x
      const dy = point.y - panStartRef.current.pointer.y
      if (Math.hypot(dx, dy) > TAP_MOVE_THRESHOLD_PX) {
        panStartRef.current.moved = true
      }

      if (transformRef.current.scale > MIN_SCALE) {
        commitTransform({
          scale: transformRef.current.scale,
          x: panStartRef.current.offset.x + dx,
          y: panStartRef.current.offset.y + dy,
        })
      }
    }
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLImageElement>) => {
    const panStart = panStartRef.current
    pointersRef.current.delete(event.pointerId)

    if (pointersRef.current.size < 2) {
      pinchRef.current = null
    }

    if (pointersRef.current.size === 0) {
      setIsDragging(false)
      panStartRef.current = null

      if (event.pointerType === 'touch' && panStart && !panStart.moved) {
        const now = Date.now()
        const point = { x: event.clientX, y: event.clientY }
        const lastTap = lastTapRef.current

        if (
          lastTap &&
          now - lastTap.time <= DOUBLE_TAP_DELAY_MS &&
          getDistance(lastTap.point, point) <= TAP_MOVE_THRESHOLD_PX * 2
        ) {
          lastTapRef.current = null
          const targetScale =
            transformRef.current.scale > MIN_SCALE ? MIN_SCALE : DOUBLE_TAP_SCALE
          zoomAtPoint(targetScale, point.x, point.y, true)
        } else {
          lastTapRef.current = { time: now, point }
        }
      }
    }
  }

  const handleDoubleClick = (event: React.MouseEvent<HTMLImageElement>) => {
    event.stopPropagation()
    const targetScale = transformRef.current.scale > MIN_SCALE ? MIN_SCALE : DOUBLE_TAP_SCALE
    zoomAtPoint(targetScale, event.clientX, event.clientY, true)
  }

  const isZoomed = transform.scale > MIN_SCALE

  return createPortal(
    <motion.div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={t('ui.imagePreview')}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration, ease: 'easeOut' }}
      className="fixed inset-0 z-[60] flex touch-none items-center justify-center overflow-hidden bg-bg/95 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t('ui.close')}
        className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted shadow-lg transition-colors duration-200 hover:border-accent hover:text-accent"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          focusable="false"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          className="h-4 w-4"
        >
          <path d="m4 4 8 8M12 4l-8 8" />
        </svg>
      </button>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
        transition={{ duration, ease: 'easeOut' }}
        className="flex items-center justify-center"
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          draggable={false}
          onClick={(event) => event.stopPropagation()}
          onDoubleClick={handleDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
          }}
          className={cn(
            'max-h-[85dvh] max-w-full rounded-base border border-border object-contain shadow-2xl select-none',
            animateTransform && 'transition-transform duration-200 ease-out',
            isZoomed ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in',
          )}
        />
      </motion.div>
    </motion.div>,
    document.body,
  )
}

/** Thumbnail that opens the full image (or GIF) in a lightbox on click. */
export const ImagePreview = ({
  src,
  alt,
  width,
  height,
  className,
  triggerClassName,
  loading = 'lazy',
}: ImagePreviewProps) => {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={cn('relative z-10 block cursor-pointer', triggerClassName)}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          className={className}
        />
      </button>

      <AnimatePresence>
        {open ? <Lightbox src={src} alt={alt} onClose={close} /> : null}
      </AnimatePresence>
    </>
  )
}
