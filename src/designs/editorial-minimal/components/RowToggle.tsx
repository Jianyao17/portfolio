import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'

type RowToggleProps = {
  readonly expanded: boolean
  readonly controls: string
  readonly onToggle: () => void
}

export const RowToggle = ({ expanded, controls, onToggle }: RowToggleProps) => {
  const { t } = useLocale()

  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onToggle}
      className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-muted uppercase transition-colors duration-200 ease-out group-hover:text-accent after:absolute after:inset-0 after:content-[''] hover:text-accent"
    >
      {expanded ? t('ui.hideDetails') : t('ui.showDetails')}
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          'h-3.5 w-3.5 transition-transform duration-200 ease-out',
          expanded && 'rotate-180',
        )}
      >
        <path d="m4 6 4 4 4-4" />
      </svg>
    </button>
  )
}
