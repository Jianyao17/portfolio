import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

import { cn } from '@/lib/cn'
import { useLocale } from '@/i18n/locales'
import type { LocalizedPortfolioContent } from '@/i18n/localize'

import { LocaleText } from '@/components/ui/LocaleText'
import { ImagePreview } from '@/components/ui/ImagePreview'

type DisclosureProps = {
  readonly summary: string
  readonly highlights?: readonly string[]
  readonly media?: LocalizedPortfolioContent['experiences'][number]['media']
  /** Extra rows rendered between the highlights and the media (e.g. a credential). */
  readonly children?: ReactNode
}

/**
 * Clamped summary with a fade and a disclosure control, expanding to reveal
 * highlights, extra rows, and media. The collapsed content stays out of the
 * DOM, while the `aria-controls` target always exists.
 */
export const Disclosure = ({ summary, highlights, media, children }: DisclosureProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  const [expanded, setExpanded] = useState(false)
  const [summaryOverflows, setSummaryOverflows] = useState(false)
  const summaryRef = useRef<HTMLParagraphElement | null>(null)
  const contentId = useId()
  const hasExtra = Boolean(
    (highlights && highlights.length > 0) || (media && media.length > 0) || children,
  )
  const canExpand = hasExtra || summaryOverflows

  useEffect(() => {
    if (expanded) {
      return
    }

    const element = summaryRef.current
    if (!element) {
      return
    }

    setSummaryOverflows(element.scrollHeight > element.clientHeight + 1)
  }, [expanded, summary])

  return (
    <div>
      <div className="relative">
        <p
          ref={summaryRef}
          className={cn('text-sm leading-relaxed text-muted', !expanded && 'line-clamp-3')}
        >
          <LocaleText text={summary} />
        </p>
        {!expanded && canExpand ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-surface to-transparent"
          />
        ) : null}
      </div>

      <div id={contentId}>
        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.div
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="space-y-4 pt-2">
                {highlights && highlights.length > 0 ? (
                  <ul className="space-y-1 text-sm text-muted">
                    {/* Highlight strings change with the locale, so the index is the
                        only stable key; keying on the text itself would remount the row. */}
                    {highlights.map((highlight, index) => (
                      <li key={index} className="relative pl-5">
                        {/* Drawn marker instead of list-disc: the highlight text is an
                            inline-block (for the locale ripple), which would drop a
                            native marker to the last wrapped line. */}
                        <span
                          aria-hidden="true"
                          className="absolute top-[0.55em] left-1.5 h-[0.35em] w-[0.35em] rounded-full bg-accent"
                        />
                        <LocaleText text={highlight} />
                      </li>
                    ))}
                  </ul>
                ) : null}

                {children}

                {media && media.length > 0 ? (
                  <ul className="flex flex-wrap gap-3">
                    {media.map((item) => (
                      <li key={item.src}>
                        <ImagePreview
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          className="h-24 w-auto rounded-base border border-border object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {canExpand ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => setExpanded((value) => !value)}
          className="sw-text-gold-ink mt-3 inline-flex cursor-pointer items-center gap-1.5 py-1 text-sm font-medium transition-colors duration-200 after:absolute after:inset-0 after:content-[''] hover:text-accent"
        >
          <LocaleText text={expanded ? t('ui.hideDetails') : t('ui.showDetails')} />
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
      ) : null}
    </div>
  )
}
