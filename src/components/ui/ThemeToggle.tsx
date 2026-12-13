import { motion, useReducedMotion } from 'motion/react'

import { useLocale } from '@/i18n/locales'
import { toggleThemeWithTransition, useTheme } from '@/lib/theme'
import { cn } from '@/lib/cn'

type ThemeToggleProps = {
  readonly className?: string
}

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
  </svg>
)

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const { isDark } = useTheme()
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      onClick={(event) => toggleThemeWithTransition(event.currentTarget)}
      aria-label={t('theme.toggle')}
      aria-pressed={isDark}
      className={cn(
        'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-base border border-border text-muted transition-colors duration-200 hover:border-accent hover:text-accent',
        className,
      )}
    >
      <motion.span
        key={isDark ? 'sun' : 'moon'}
        initial={reduceMotion ? false : { rotate: -45, scale: 0.75, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
        className="inline-flex items-center justify-center"
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </motion.span>
    </button>
  )
}
