import { useId, useState, type ReactNode } from 'react'

import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'

type DataRecordProps = {
  readonly index: string
  readonly title: string
  readonly subtitle: ReactNode
  readonly meta: string
  readonly tag?: string
  readonly preview?: string
  readonly children?: ReactNode
}

const isInteractiveTarget = (target: EventTarget | null): boolean =>
  target instanceof Element && target.closest('a, button') !== null

export const DataRecord = ({
  index,
  title,
  subtitle,
  meta,
  tag,
  preview,
  children,
}: DataRecordProps) => {
  const { t } = useLocale()
  const [expanded, setExpanded] = useState(false)
  const contentId = useId()

  return (
    <article
      className="ga-clip group relative cursor-pointer border border-border bg-surface p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent motion-reduce:hover:translate-y-0 sm:p-6 [&_a]:relative [&_a]:z-10"
      onClick={(event) => {
        if (isInteractiveTarget(event.target)) {
          return
        }

        setExpanded((value) => !value)
      }}
    >
      <div className="grid gap-x-6 gap-y-2 sm:grid-cols-[2.75rem_minmax(0,1fr)_auto]">
        <span
          aria-hidden="true"
          className="pt-1 font-mono text-[0.65rem] tracking-[0.18em] text-muted"
        >
          {index}
        </span>

        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-base font-semibold tracking-tight text-fg sm:text-lg">{title}</h3>
            {tag ? (
              <span className="border border-border bg-bg px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.04em] text-muted">
                {tag}
              </span>
            ) : null}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{subtitle}</p>
        </div>

        <p className="font-mono text-[0.65rem] tracking-[0.08em] text-muted sm:text-right">
          {meta}
        </p>
      </div>

      {preview ? (
        <div className="mt-4 max-w-2xl">
          <p className={cn('text-sm leading-relaxed text-muted', !expanded && 'line-clamp-2')}>
            {preview}
          </p>
        </div>
      ) : null}

      <div id={contentId} className={expanded ? 'mt-5 space-y-3' : 'hidden'}>
        {expanded ? children : null}
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((value) => !value)}
        className="hover:text-ember mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 font-mono text-[0.6rem] tracking-[0.2em] text-accent uppercase transition-colors duration-150 after:absolute after:inset-0 after:content-['']"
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
          className={cn('h-3.5 w-3.5 transition-transform duration-200', expanded && 'rotate-180')}
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
    </article>
  )
}
