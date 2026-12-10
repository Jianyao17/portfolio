import { useLocale } from '@/i18n/useLocale'

type ThemeToggleProps = {
  readonly isDark: boolean
  readonly onToggle: () => void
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

export const ThemeToggle = ({ isDark, onToggle }: ThemeToggleProps) => {
  const { t } = useLocale()

  return (
    <button
      type="button"
      aria-label={t('theme.toggle')}
      aria-pressed={isDark}
      onClick={onToggle}
      className="inline-flex h-11 w-11 items-center justify-center rounded-base border border-border text-muted transition-[color,border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent hover:text-accent"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
