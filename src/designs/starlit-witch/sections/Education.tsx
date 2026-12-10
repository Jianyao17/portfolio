import { Container } from '@/components/ui/Container'
import { ExpandableDetails } from '@/designs/starlit-witch/components/ExpandableDetails'
import { SectionHeading } from '@/designs/starlit-witch/components/SectionHeading'
import type { UiStringKey } from '@/i18n/dictionaries'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPeriod } from '@/lib/format-period'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'

const STATUS_LABEL_KEYS: Record<'completed' | 'in-progress', UiStringKey> = {
  completed: 'education.status.completed',
  'in-progress': 'education.status.inProgress',
}

type EducationProps = {
  readonly education: LocalizedPortfolioContent['education']
}

export const Education = ({ education }: EducationProps) => {
  const { t, locale } = useLocale()

  return (
    <section id="education" aria-labelledby="education-title" className="py-16 sm:py-24">
      <Container>
        <SectionHeading id="education-title" index="05" title={t('education.title')} />

        <ul className="mt-10 space-y-4">
          {education.map((entry) => (
            <li key={entry.id}>
              <article className="sw-lift sw-hover-gold sw-card-glow sw-card-vellum relative cursor-pointer rounded-[1.25rem] border border-border bg-surface/60 p-5 backdrop-blur-md sm:p-6 [&_a]:relative [&_a]:z-10">
                <span aria-hidden="true" className="sw-card-sheen" />
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-fg sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {entry.institution.href ? (
                        <a
                          href={entry.institution.href}
                          {...externalLinkProps(entry.institution.href)}
                          className="transition-colors duration-200 hover:text-fg hover:underline hover:underline-offset-4"
                        >
                          {entry.institution.name}
                        </a>
                      ) : (
                        entry.institution.name
                      )}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2">
                    {entry.status ? (
                      <span className="sw-border-gold sw-text-gold-ink rounded-full border px-2.5 py-1 text-[0.7rem] font-medium tracking-wide">
                        {t(STATUS_LABEL_KEYS[entry.status])}
                      </span>
                    ) : null}
                    <p className="text-xs tracking-wide text-muted">
                      {formatPeriod(entry.period, locale, t('experience.present'))}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4">
                  {entry.credential?.url ? (
                    <a
                      href={entry.credential.url}
                      {...externalLinkProps(entry.credential.url)}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
                    >
                      {t('education.verify')}
                    </a>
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

                {entry.description ? (
                  <div className="mt-2">
                    <ExpandableDetails summary={entry.description}>
                      {entry.location ? (
                        <p className="text-xs text-muted">{formatPlace(entry.location)}</p>
                      ) : null}

                      {entry.highlights && entry.highlights.length > 0 ? (
                        <ul className="list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">
                          {entry.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      ) : null}

                      {entry.credential ? (
                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted">
                          {entry.credential.id ? (
                            <p className="sw-text-gold-ink">{entry.credential.id}</p>
                          ) : null}
                          {entry.credential.issuedAt ? (
                            <p>
                              {formatPeriod(
                                {
                                  start: entry.credential.issuedAt,
                                  end: entry.credential.issuedAt,
                                },
                                locale,
                                t('experience.present'),
                              )}
                            </p>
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
                    </ExpandableDetails>
                  </div>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
