import { Container } from '@/components/ui/Container'
import { LocaleText } from '@/components/ui/LocaleText'
import { Disclosure } from '@/components/portfolio/Disclosure'
import { CredentialPanel } from '@/components/portfolio/CredentialPanel'
import { OrganizationMark } from '@/components/portfolio/OrganizationMark'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { SectionHeading } from '@/components/ui/SectionHeading'

import { externalLinkProps } from '@/lib/links'
import { formatPlace } from '@/lib/format'
import { formatPeriod } from '@/lib/format'

import { useLocale } from '@/i18n/locales'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import type { UiStringKey } from '@/i18n/dictionaries'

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
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <RevealOnScroll>
        <Container>
          <SectionHeading
            id="education-title"
            index="05"
            title={t('education.title')}
            description={t('education.intro')}
          />

          <ul className="mt-6 space-y-4">
            {education.map((entry) => (
              <li key={entry.id}>
                <article className="sw-lift sw-hover-gold sw-card-glow sw-card-vellum relative cursor-pointer rounded-[1.25rem] border border-border bg-surface/60 p-5 backdrop-blur-md sm:p-6 [&_a]:relative [&_a]:z-10">
                  <span aria-hidden="true" className="sw-card-sheen" />
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="min-w-0">
                      <h3 className="font-serif text-lg leading-tight font-semibold text-fg sm:text-xl">
                        <LocaleText text={entry.title} />
                      </h3>
                      <div className="mt-1 flex items-center gap-2">
                        <OrganizationMark organization={entry.institution} />
                        <p className="text-sm text-muted">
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
                          {entry.location ? <span> · {formatPlace(entry.location)}</span> : null}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-2 sm:justify-end sm:text-right">
                      {entry.status ? (
                        <span className="sw-border-gold sw-text-gold-ink rounded-full border px-2.5 py-1 text-[0.7rem] font-medium tracking-wide">
                          <LocaleText text={t(STATUS_LABEL_KEYS[entry.status])} />
                        </span>
                      ) : null}
                      <p className="text-xs tracking-wide text-muted">
                        <LocaleText
                          text={formatPeriod(entry.period, locale, t('experience.present'), {
                            long: true,
                          })}
                        />
                      </p>
                    </div>
                  </div>

                  {entry.degree ? (
                    <div className="mt-2 flex flex-wrap items-center gap-x-4">
                      <p className="text-sm text-fg">
                        {entry.degree.level} · <LocaleText text={entry.degree.field} />
                        {entry.degree.gpa ? (
                          <>
                            {' · '}
                            <LocaleText text={t('education.gpa')} /> {entry.degree.gpa.value}/
                            {entry.degree.gpa.scale}
                          </>
                        ) : null}
                      </p>
                    </div>
                  ) : null}

                  {entry.description || entry.credential ? (
                    <div className="mt-3">
                      <Disclosure
                        summary={entry.description ?? ''}
                        media={entry.credential ? undefined : entry.media}
                      >
                        {entry.credential ? (
                          <CredentialPanel credential={entry.credential} image={entry.media?.[0]} />
                        ) : null}
                      </Disclosure>
                    </div>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </RevealOnScroll>
    </section>
  )
}
