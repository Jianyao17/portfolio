import { motion, useAnimationControls, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'
import { getLocaleWaveOrigin } from '@/lib/locale-wave'

type LocaleTextProps = {
  readonly text: string
  readonly className?: string
}

/** Longest extra wait for the text farthest from the ripple origin. */
const RIPPLE_SPREAD = 0.5
const FADE_DURATION = 0.1

/**
 * Text that fades and rises when the locale changes. The delay is derived from
 * the distance to the language control, so the change ripples out from it.
 * Nothing remounts, so expanded cards, filters, and dialogs keep their state.
 */
export const LocaleText = ({ text, className }: LocaleTextProps) => {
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

    const origin = getLocaleWaveOrigin()
    const rect = elementRef.current?.getBoundingClientRect()
    const distance = rect
      ? Math.hypot(rect.left + rect.width / 2 - origin.x, rect.top + rect.height / 2 - origin.y)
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

  return (
    <motion.span
      ref={elementRef}
      lang={locale}
      animate={controls}
      className={cn('inline-block', className)}
    >
      {text}
    </motion.span>
  )
}
