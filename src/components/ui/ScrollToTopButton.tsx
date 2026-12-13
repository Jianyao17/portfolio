import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/cn'
import { useLocale } from '@/i18n/locales'

type ScrollToTopButtonProps = {
  readonly className?: string
}

/** Floating control that returns the page to the top once scrolled. */
export const ScrollToTopButton = ({ className }: ScrollToTopButtonProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) {
    return null
  }

  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      }}
      aria-label={t('ui.scrollToTop')}
      className={cn(
        'inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted shadow-lg transition-colors duration-200 hover:border-accent hover:text-accent',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  )
}
