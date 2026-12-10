import { Container } from '@/components/ui/Container'
import type { UiStringKey } from '@/i18n/dictionaries'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPeriod } from '@/lib/format-period'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'

import { DataRecord } from '../components/DataRecord'
import { SectionHeading } from '../components/SectionHeading'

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
    <section id="education" aria-labelledby="education-title" className="bg-bg py-20 sm:py-28">
      <Container>
        <SectionHeading id="education-title" index="04" title={t('education.title')} />

        <ol className="mt-6 space-y-3">
          {education.map((entry, entryIndex) => (
            <li key={entry.id}>
              <DataRecord
                index={`04.${String(entryIndex + 1).padStart(2, '0')}`}
                title={entry.title}
                tag={entry.status ? t(STATUS_LABEL_KEYS[entry.status]) : undefined}
                meta={formatPeriod(entry.period, locale, t('experience.present'))}
                preview={entry.description}
                subtitle={
                  entry.institution.href ? (
                    <a
                      href={entry.institution.href}
                      {...externalLinkProps(entry.institution.href)}
                      className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      {entry.institution.name}
                    </a>
                  ) : (
                    entry.institution.name
                  )
                }
              >
                {entry.location ? (
                  <p className="font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase">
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

                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="space-y-1.5 border-l border-border pl-4 text-sm leading-relaxed text-muted">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                {entry.credential?.url ? (
                  <p>
                    <a
                      href={entry.credential.url}
                      {...externalLinkProps(entry.credential.url)}
                      className="hover:text-ember inline-flex min-h-11 items-center font-mono text-[0.6rem] tracking-[0.2em] text-accent uppercase transition-colors"
                    >
                      {t('education.verify')}
                    </a>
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
                          className="h-24 w-auto border border-border object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </DataRecord>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
