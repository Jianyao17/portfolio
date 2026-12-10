import { useId, useState, type ReactNode } from 'react'

import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'

type ExpandableDetailsProps = {
  readonly summary: string
  readonly children?: ReactNode
}

/**
 * Clamped summary with a fade and a disclosure control. The collapsed content
 * stays out of the DOM, while the `aria-controls` target always exists.
 */
export const ExpandableDetails = ({ summary, children }: ExpandableDetailsProps) => {
  const { t } = useLocale()
  const [expanded, setExpanded] = useState(false)
  const contentId = useId()

  return (
    <div>
      <div className="relative">
        <p className={cn('text-sm leading-relaxed text-muted', !expanded && 'line-clamp-3')}>
          {summary}
        </p>
        {expanded ? null : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-surface to-transparent"
          />
        )}
      </div>

      <div id={contentId} className={expanded ? 'mt-4 space-y-3' : 'hidden'}>
        {expanded ? children : null}
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((value) => !value)}
        className="sw-text-gold-ink mt-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-medium transition-colors duration-200 after:absolute after:inset-0 after:content-[''] hover:text-accent"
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
          className={cn('h-4 w-4 transition-transform duration-200', expanded && 'rotate-180')}
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
    </div>
  )
}
