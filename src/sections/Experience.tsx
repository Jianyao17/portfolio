import { motion, useReducedMotion, type Variants } from 'motion/react'

import { Container } from '@/components/ui/Container'
import { LocaleText } from '@/components/ui/LocaleText'
import { Disclosure } from '@/components/portfolio/Disclosure'
import { OrganizationMark } from '@/components/portfolio/OrganizationMark'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { SectionHeading } from '@/components/ui/SectionHeading'

import { externalLinkProps } from '@/lib/links'
import { formatPeriod } from '@/lib/format'
import { formatPlace } from '@/lib/format'

import type { ExperienceKind } from '@/content/types'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import type { UiStringKey } from '@/i18n/dictionaries'
import { useLocale } from '@/i18n/locales'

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

const LIST_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export const Experience = ({ experiences }: ExperienceProps) => {
  const { t, locale } = useLocale()
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <Container>
        <RevealOnScroll>
          <SectionHeading
            id="experience-title"
            index="03"
            title={t('experience.title')}
            description={t('experience.intro')}
          />
        </RevealOnScroll>

        <div className="relative mt-6">
          <motion.span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px origin-top bg-border"
            initial={reduceMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' }}
          />

          <motion.ol
            className="relative space-y-8"
            variants={LIST_VARIANTS}
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {experiences.map((entry) => (
              <motion.li
                key={entry.id}
                className="relative pl-8"
                variants={reduceMotion ? undefined : ITEM_VARIANTS}
              >
                <span
                  aria-hidden="true"
                  className="sw-bg-gold absolute top-7 left-[1px] h-3.5 w-3.5 rotate-45 rounded-[2px] ring-4 ring-bg"
                />
                <article className="sw-lift sw-hover-gold sw-card-glow sw-card-vellum relative cursor-pointer rounded-[1.25rem] border border-border bg-surface/60 p-5 backdrop-blur-md sm:p-6 [&_a]:relative [&_a]:z-10">
                  <span aria-hidden="true" className="sw-card-sheen" />
                  <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-6">
                    <p className="sw-text-gold-ink text-[0.7rem] font-medium tracking-[0.2em] uppercase sm:col-start-1 sm:row-start-1">
                      <LocaleText text={t(KIND_LABEL_KEYS[entry.kind])} />
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:col-span-2 sm:row-start-2">
                      <h3 className="font-serif text-lg leading-tight font-semibold text-fg sm:text-xl">
                        <LocaleText text={entry.title} />
                      </h3>
                      {entry.award ? (
                        <span className="sw-border-gold sw-text-gold-ink inline-flex shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] font-medium tracking-wide">
                          <LocaleText
                            text={`${entry.award.label}${entry.award.scope ? ` (${entry.award.scope})` : ''}`}
                          />
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-2 sm:col-span-2 sm:row-start-3">
                      <OrganizationMark organization={entry.organization} />
                      <p className="text-sm text-muted">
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
                        {entry.role ? (
                          <span>
                            {' · '}
                            <LocaleText text={entry.role} />
                          </span>
                        ) : null}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 text-xs tracking-wide text-muted sm:col-start-2 sm:row-start-1 sm:justify-self-end sm:text-right">
                      <p>
                        <LocaleText
                          text={formatPeriod(entry.period, locale, t('experience.present'), {
                            long: true,
                          })}
                        />
                      </p>
                      {entry.location ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <p>{formatPlace(entry.location)}</p>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-3">
                    <Disclosure
                      summary={entry.summary}
                      highlights={entry.highlights}
                      media={entry.media}
                    />
                  </div>
                </article>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </Container>
    </section>
  )
}
