import { Container } from '@/components/ui/Container'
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
    <section id="experience" aria-labelledby="experience-title" className="py-16 sm:py-20">
      <Container>
        <h2 id="experience-title" className="text-2xl font-semibold text-fg">
          {t('experience.title')}
        </h2>

        <ol className="mt-8 space-y-6">
          {experiences.map((entry) => (
            <li key={entry.id}>
              <article className="rounded-base border border-border bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-fg">{entry.title}</h3>
                  <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                    {t(KIND_LABEL_KEYS[entry.kind])}
                  </span>
                </div>

                <p className="mt-1 text-sm text-muted">
                  {entry.organization.href ? (
                    <a
                      href={entry.organization.href}
                      {...externalLinkProps(entry.organization.href)}
                      className="underline-offset-4 hover:text-fg hover:underline"
                    >
                      {entry.organization.name}
                    </a>
                  ) : (
                    entry.organization.name
                  )}
                  {entry.role ? ` · ${entry.role}` : null}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {formatPeriod(entry.period, locale, t('experience.present'))}
                </p>
                {entry.location ? (
                  <p className="mt-1 text-xs text-muted">{formatPlace(entry.location)}</p>
                ) : null}

                <p className="mt-3 text-sm text-muted">{entry.summary}</p>

                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                {entry.award ? (
                  <p className="mt-3 text-sm text-fg">
                    {entry.award.label}
                    {entry.award.scope ? ` (${entry.award.scope})` : null}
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

                {entry.links && entry.links.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-4">
                    {entry.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          {...externalLinkProps(link.href)}
                          className="text-sm font-medium text-accent underline-offset-4 hover:underline"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
