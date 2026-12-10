import { Container } from '@/components/ui/Container'
import type { ExperienceKind } from '@/content/types'
import type { UiStringKey } from '@/i18n/dictionaries'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPeriod } from '@/lib/format-period'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'

import { DataRecord } from '../components/DataRecord'
import { SectionHeading } from '../components/SectionHeading'
import { SkillChips } from '../components/SkillChips'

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
  readonly skills: LocalizedPortfolioContent['skills']
}

export const Experience = ({ experiences, skills }: ExperienceProps) => {
  const { t, locale } = useLocale()

  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-bg py-20 sm:py-28">
      <Container>
        <SectionHeading id="experience-title" index="02" title={t('experience.title')} />

        <ol className="mt-6 space-y-3">
          {experiences.map((entry, entryIndex) => (
            <li key={entry.id}>
              <DataRecord
                index={`02.${String(entryIndex + 1).padStart(2, '0')}`}
                title={entry.title}
                tag={t(KIND_LABEL_KEYS[entry.kind])}
                meta={formatPeriod(entry.period, locale, t('experience.present'))}
                preview={entry.summary}
                subtitle={
                  <>
                    {entry.organization.href ? (
                      <a
                        href={entry.organization.href}
                        {...externalLinkProps(entry.organization.href)}
                        className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {entry.organization.name}
                      </a>
                    ) : (
                      entry.organization.name
                    )}
                    {entry.role ? ` · ${entry.role}` : null}
                  </>
                }
              >
                {entry.location ? (
                  <p className="font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase">
                    {formatPlace(entry.location)}
                  </p>
                ) : null}

                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="space-y-1.5 border-l border-border pl-4 text-sm leading-relaxed text-muted">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                {entry.award ? (
                  <p className="text-sm text-fg">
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
                          className="h-24 w-auto border border-border object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}

                {entry.skillIds && entry.skillIds.length > 0 ? (
                  <SkillChips skills={skills} ids={entry.skillIds} />
                ) : null}

                {entry.links && entry.links.length > 0 ? (
                  <ul className="flex flex-wrap gap-4">
                    {entry.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          {...externalLinkProps(link.href)}
                          className="hover:text-ember inline-flex min-h-11 items-center font-mono text-[0.6rem] tracking-[0.2em] text-accent uppercase transition-colors"
                        >
                          {link.label}
                        </a>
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
