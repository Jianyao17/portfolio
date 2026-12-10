import { useId, useState } from 'react'

import { Container } from '@/components/ui/Container'
import type { ExperienceKind } from '@/content/types'
import type { UiStringKey } from '@/i18n/dictionaries'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'
import { formatPeriod } from '@/lib/format-period'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'

import { RowToggle } from '../components/RowToggle'
import { SectionHeading } from '../components/SectionHeading'

const KIND_LABEL_KEYS: Record<ExperienceKind, UiStringKey> = {
  work: 'experience.kind.work',
  internship: 'experience.kind.internship',
  freelance: 'experience.kind.freelance',
  competition: 'experience.kind.competition',
  organization: 'experience.kind.organization',
  volunteer: 'experience.kind.volunteer',
}

type ExperienceRowProps = {
  readonly entry: LocalizedPortfolioContent['experiences'][number]
}

const isInteractiveTarget = (target: EventTarget | null): boolean =>
  target instanceof Element && target.closest('a, button') !== null

const ExperienceRow = ({ entry }: ExperienceRowProps) => {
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
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            {t(KIND_LABEL_KEYS[entry.kind])}
          </p>
          <h3 className="mt-2 text-xl font-medium tracking-tight text-fg transition-colors duration-200 ease-out group-hover:text-accent">
            {entry.title}
          </h3>

          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="text-sm text-muted">
              {entry.organization.href ? (
                <a
                  href={entry.organization.href}
                  {...externalLinkProps(entry.organization.href)}
                  className="underline decoration-border underline-offset-4 transition-colors duration-200 ease-out hover:text-fg hover:decoration-accent"
                >
                  {entry.organization.name}
                </a>
              ) : (
                entry.organization.name
              )}
              {entry.role ? <span className="text-muted"> · {entry.role}</span> : null}
            </p>

            <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
              {formatPeriod(entry.period, locale, t('experience.present'))}
            </p>
          </div>
        </div>

        <p
          className={cn(
            'mt-4 max-w-3xl text-sm leading-relaxed text-muted',
            !expanded && 'line-clamp-2',
          )}
        >
          {entry.summary}
        </p>

        <RowToggle
          expanded={expanded}
          controls={contentId}
          onToggle={() => setExpanded((value) => !value)}
        />

        <div id={contentId} className={expanded ? 'mt-2' : 'hidden'}>
          {expanded ? (
            <div className="max-w-3xl space-y-4">
              {entry.location ? (
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  {formatPlace(entry.location)}
                </p>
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

              {entry.award ? (
                <p className="text-sm text-fg">
                  {entry.award.label}
                  {entry.award.scope ? (
                    <span className="text-muted"> · {entry.award.scope}</span>
                  ) : null}
                </p>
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

              {entry.links && entry.links.length > 0 ? (
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {entry.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        {...externalLinkProps(link.href)}
                        className="inline-flex min-h-11 items-center text-sm text-fg underline decoration-border underline-offset-4 transition-colors duration-200 ease-out hover:text-accent hover:decoration-accent"
                      >
                        {link.label}
                      </a>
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

type ExperienceProps = {
  readonly experiences: LocalizedPortfolioContent['experiences']
}

export const Experience = ({ experiences }: ExperienceProps) => {
  const { t } = useLocale()

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="experience-title" index="02" title={t('experience.title')} />

        <ol className="divide-y divide-border border-b border-border">
          {experiences.map((entry) => (
            <ExperienceRow key={entry.id} entry={entry} />
          ))}
        </ol>
      </Container>
    </section>
  )
}
