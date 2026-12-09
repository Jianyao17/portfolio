import { Container } from '@/components/ui/Container'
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
    <section id="education" aria-labelledby="education-title" className="py-16 sm:py-20">
      <Container>
        <h2 id="education-title" className="text-2xl font-semibold text-fg">
          {t('education.title')}
        </h2>

        <ul className="mt-8 space-y-6">
          {education.map((entry) => (
            <li key={entry.id}>
              <article className="rounded-base border border-border bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-fg">{entry.title}</h3>
                  {entry.status ? (
                    <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                      {t(STATUS_LABEL_KEYS[entry.status])}
                    </span>
                  ) : null}
                </div>

                <p className="mt-1 text-sm text-muted">
                  {entry.institution.href ? (
                    <a
                      href={entry.institution.href}
                      {...externalLinkProps(entry.institution.href)}
                      className="underline-offset-4 hover:text-fg hover:underline"
                    >
                      {entry.institution.name}
                    </a>
                  ) : (
                    entry.institution.name
                  )}
                  {' · '}
                  {formatPeriod(entry.period, locale, t('experience.present'))}
                </p>
                {entry.location ? (
                  <p className="mt-1 text-xs text-muted">{formatPlace(entry.location)}</p>
                ) : null}

                {entry.description ? (
                  <p className="mt-3 text-sm text-muted">{entry.description}</p>
                ) : null}

                {entry.degree ? (
                  <p className="mt-2 text-sm text-fg">
                    {entry.degree.level} · {entry.degree.field}
                    {entry.degree.gpa
                      ? ` · ${t('education.gpa')} ${entry.degree.gpa.value}/${entry.degree.gpa.scale}`
                      : null}
                  </p>
                ) : null}

                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                {entry.credential?.url ? (
                  <p className="mt-3">
                    <a
                      href={entry.credential.url}
                      {...externalLinkProps(entry.credential.url)}
                      className="text-sm font-medium text-accent underline-offset-4 hover:underline"
                    >
                      {t('education.verify')}
                    </a>
                  </p>
                ) : null}

                {entry.media && entry.media.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-3">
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
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
