import { Container } from '@/components/ui/Container'
import { ExpandableDetails } from '@/designs/starlit-witch/components/ExpandableDetails'
import { SectionHeading } from '@/designs/starlit-witch/components/SectionHeading'
import type { ExperienceKind } from '@/content/types'
import type { UiStringKey } from '@/i18n/dictionaries'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPeriod } from '@/lib/format-period'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'

const KIND_LABEL_KEYS: Record<ExperienceKind, UiStringKey> = {
  work: 'experience.kind.work',
  internship: 'experience.kind.internship',
  freelance: 'experience.kind.freelance',
  competition: 'experience.kind.competition',
  organization: 'experience.kind.organization',
  volunteer: 'experience.kind.volunteer',
}

type ExperienceProps = {
  readonly experiences: LocalizedPortfolioContent['experiences']
}

export const Experience = ({ experiences }: ExperienceProps) => {
  const { t, locale } = useLocale()

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 sm:py-24">
      <Container>
        <SectionHeading id="experience-title" index="03" title={t('experience.title')} />

        <ol className="relative mt-10 space-y-8 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-border">
          {experiences.map((entry) => (
            <li key={entry.id} className="relative pl-8">
              <span
                aria-hidden="true"
                className="sw-bg-gold absolute top-7 left-[1px] h-3.5 w-3.5 rotate-45 rounded-[2px] ring-4 ring-bg"
              />
              <article className="sw-lift sw-hover-gold sw-card-glow sw-card-vellum relative cursor-pointer rounded-[1.25rem] border border-border bg-surface/60 p-5 backdrop-blur-md sm:p-6 [&_a]:relative [&_a]:z-10">
                <span aria-hidden="true" className="sw-card-sheen" />
                <div className="flex items-start justify-between gap-4 sm:gap-6">
                  <div className="min-w-0">
                    <p className="sw-text-gold-ink text-[0.7rem] font-medium tracking-[0.2em] uppercase">
                      {t(KIND_LABEL_KEYS[entry.kind])}
                    </p>
                    <h3 className="mt-1 font-serif text-lg leading-tight font-semibold text-fg sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {entry.organization.href ? (
                        <a
                          href={entry.organization.href}
                          {...externalLinkProps(entry.organization.href)}
                          className="transition-colors duration-200 hover:text-fg hover:underline hover:underline-offset-4"
                        >
                          {entry.organization.name}
                        </a>
                      ) : (
                        entry.organization.name
                      )}
                      {entry.role ? <span> · {entry.role}</span> : null}
                    </p>
                  </div>

                  <div className="shrink-0 text-right text-xs tracking-wide text-muted">
                    <p>{formatPeriod(entry.period, locale, t('experience.present'))}</p>
                    {entry.location ? <p className="mt-1">{formatPlace(entry.location)}</p> : null}
                  </div>
                </div>

                <div className="mt-2">
                  <ExpandableDetails summary={entry.summary}>
                    {entry.highlights && entry.highlights.length > 0 ? (
                      <ul className="list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    ) : null}

                    {entry.award ? (
                      <p className="sw-border-gold sw-text-gold-ink inline-flex rounded-full border px-3 py-1 text-sm">
                        {entry.award.label}
                        {entry.award.scope ? ` (${entry.award.scope})` : null}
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
                      <ul className="flex flex-wrap gap-4">
                        {entry.links.map((link) => (
                          <li key={link.href}>
                            <a
                              href={link.href}
                              {...externalLinkProps(link.href)}
                              className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </ExpandableDetails>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
