import { useAnimationControls, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useLocale } from '@/i18n/locales'

type Point = {
  readonly x: number
  readonly y: number
}

let origin: Point | null = null

/** Remembers the centre of the control that switched the locale. */
export const setLocaleWaveOrigin = (element: Element): void => {
  const rect = element.getBoundingClientRect()
  origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

/** Falls back to the viewport centre when the locale changed another way. */
export const getLocaleWaveOrigin = (): Point =>
  origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 }

/** Longest extra wait for the text farthest from the ripple origin. */
const RIPPLE_SPREAD = 0.5
const FADE_DURATION = 0.1

/**
 * Animates text when the locale changes. The delay is derived from the distance
 * to the language control, so the change ripples out from it. Nothing remounts,
 * so expanded cards, filters, and dialogs keep their state.
 */
export const useLocaleRipple = () => {
  const { locale } = useLocale()
  const reduceMotion = useReducedMotion()
  const controls = useAnimationControls()
  const elementRef = useRef<HTMLSpanElement | null>(null)
  const lastLocaleRef = useRef(locale)

  useEffect(() => {
    if (lastLocaleRef.current === locale) {
      return
    }

    lastLocaleRef.current = locale

    if (reduceMotion) {
      return
    }

    const originPoint = getLocaleWaveOrigin()
    const rect = elementRef.current?.getBoundingClientRect()
    const distance = rect
      ? Math.hypot(
          rect.left + rect.width / 2 - originPoint.x,
          rect.top + rect.height / 2 - originPoint.y,
        )
      : 0
    const maxDistance = Math.hypot(window.innerWidth, window.innerHeight) || 1
    const delay = Math.min(distance / maxDistance, 1) * RIPPLE_SPREAD

    // Hide the new text straight away, then let it rise in after its wave slot.
    controls.set({ opacity: 0, y: 4 })
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: FADE_DURATION, delay, ease: 'easeOut' },
    })
  }, [locale, reduceMotion, controls])

  return { locale, controls, elementRef }
}
