import { useId, useState, type ReactNode } from 'react'

import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'

type ExpandableCardProps = {
  readonly title: ReactNode
  readonly badge?: ReactNode
  readonly subtitle?: ReactNode
  readonly meta?: ReactNode
  readonly preview?: string
  readonly children?: ReactNode
}

export const ExpandableCard = ({
  title,
  badge,
  subtitle,
  meta,
  preview,
  children,
}: ExpandableCardProps) => {
  const { t } = useLocale()
  const [expanded, setExpanded] = useState(false)
  const contentId = useId()

  return (
    <article className="group relative cursor-pointer rounded-base border border-border bg-surface p-5 transition-colors duration-200 ease-out hover:border-accent [&_a]:relative [&_a]:z-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-base font-semibold text-fg">{title}</h3>
        {badge ? (
          <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
            {badge}
          </span>
        ) : null}
      </div>

      {subtitle || meta ? (
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : <span />}
          {meta ? <p className="shrink-0 text-xs text-muted">{meta}</p> : null}
        </div>
      ) : null}

      {preview ? (
        <div className="relative mt-3">
          <p className={cn('text-sm text-muted', !expanded && 'line-clamp-2')}>{preview}</p>
          {!expanded ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-linear-to-t from-surface to-transparent"
            />
          ) : null}
        </div>
      ) : null}

      <div id={contentId} className={expanded ? 'mt-3 space-y-3' : 'hidden'}>
        {expanded ? children : null}
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((value) => !value)}
        className="mt-4 flex w-full cursor-pointer items-center gap-1 text-left text-sm font-medium text-accent after:absolute after:inset-0 after:content-['']"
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
          className={cn('h-4 w-4 transition-transform', expanded && 'rotate-180')}
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
    </article>
  )
}
