import { useId, useState } from 'react'

import { Container } from '@/components/ui/Container'
import type { UiStringKey } from '@/i18n/dictionaries'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'
import { formatPeriod } from '@/lib/format-period'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'

import { RowToggle } from '../components/RowToggle'
import { SectionHeading } from '../components/SectionHeading'

const STATUS_LABEL_KEYS: Record<'completed' | 'in-progress', UiStringKey> = {
  completed: 'education.status.completed',
  'in-progress': 'education.status.inProgress',
}

type EducationRowProps = {
  readonly entry: LocalizedPortfolioContent['education'][number]
}

const isInteractiveTarget = (target: EventTarget | null): boolean =>
  target instanceof Element && target.closest('a, button') !== null

const EducationRow = ({ entry }: EducationRowProps) => {
  const { t, locale } = useLocale()
  const [expanded, setExpanded] = useState(false)
  const contentId = useId()

  return (
    <li>
      <article
        className="group relative -mx-4 cursor-pointer rounded-base px-4 py-8 transition-[background-color,backdrop-filter] duration-300 ease-out hover:bg-surface hover:backdrop-blur-sm [&_a]:relative [&_a]:z-10"
        onClick={(event) => {
          if (isInteractiveTarget(event.target)) {
            return
          }

          setExpanded((value) => !value)
        }}
      >
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
          <div>
            {entry.status ? (
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-accent" />
                {t(STATUS_LABEL_KEYS[entry.status])}
              </p>
            ) : null}

            <h3 className="mt-2 text-xl font-medium tracking-tight text-fg transition-colors duration-200 ease-out group-hover:text-accent">
              {entry.title}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {entry.institution.href ? (
                <a
                  href={entry.institution.href}
                  {...externalLinkProps(entry.institution.href)}
                  className="underline decoration-border underline-offset-4 transition-colors duration-200 ease-out hover:text-fg hover:decoration-accent"
                >
                  {entry.institution.name}
                </a>
              ) : (
                entry.institution.name
              )}
              <span aria-hidden="true" className="px-2 text-border">
                ·
              </span>
              <span className="font-mono text-[11px] tracking-[0.16em] uppercase">
                {formatPeriod(entry.period, locale, t('experience.present'))}
              </span>
            </p>
          </div>
        </div>

        {entry.description ? (
          <p
            className={cn(
              'mt-4 max-w-3xl text-sm leading-relaxed text-muted',
              !expanded && 'line-clamp-2',
            )}
          >
            {entry.description}
          </p>
        ) : null}

        <RowToggle
          expanded={expanded}
          controls={contentId}
          onToggle={() => setExpanded((value) => !value)}
        />

        <div id={contentId} className={expanded ? 'mt-2' : 'hidden'}>
          {expanded ? (
            <div className="max-w-3xl space-y-4">
              {[entry.location, entry.degree].some(Boolean) ? (
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                  {entry.location ? (
                    <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                      {formatPlace(entry.location)}
                    </p>
                  ) : null}
                  {entry.degree ? (
                    <p className="text-sm text-fg">
                      {entry.degree.level} · {entry.degree.field}
                      {entry.degree.gpa
                        ? ` · ${t('education.gpa')} ${entry.degree.gpa.value}/${entry.degree.gpa.scale}`
                        : null}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {entry.highlights && entry.highlights.length > 0 ? (
                <ul className="space-y-2 border-l border-border pl-4">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm leading-relaxed text-muted">
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}

              {entry.credential ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {entry.credential.id ? (
                    <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                      {entry.credential.id}
                    </span>
                  ) : null}
                  {entry.credential.url ? (
                    <a
                      href={entry.credential.url}
                      {...externalLinkProps(entry.credential.url)}
                      className="inline-flex min-h-11 items-center text-sm text-fg underline decoration-border underline-offset-4 transition-colors duration-200 ease-out hover:text-accent hover:decoration-accent"
                    >
                      {t('education.verify')}
                    </a>
                  ) : null}
                </div>
              ) : null}

              {entry.media && entry.media.length > 0 ? (
                <ul className="flex flex-wrap gap-3">
                  {entry.media.map((media) => (
                    <li key={media.src}>
                      <img
                        src={media.src}
                        alt={media.alt}
                        width={media.width}
                        height={media.height}
                        loading="lazy"
                        className="h-24 w-auto rounded-base border border-border object-cover"
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    </li>
  )
}

type EducationProps = {
  readonly education: LocalizedPortfolioContent['education']
}

export const Education = ({ education }: EducationProps) => {
  const { t } = useLocale()

  return (
    <section id="education" aria-labelledby="education-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="education-title" index="04" title={t('education.title')} />

        <ol className="divide-y divide-border border-b border-border">
          {education.map((entry) => (
            <EducationRow key={entry.id} entry={entry} />
          ))}
        </ol>
      </Container>
    </section>
  )
}
