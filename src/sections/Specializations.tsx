import { SkillIcon } from '@/components/icons'
import { Container } from '@/components/ui/Container'
import { LocaleText } from '@/components/ui/LocaleText'
import { SkillBadge } from '@/components/ui/SkillBadge'
import {
  RevealOnScroll,
  RevealStaggerItem,
  RevealStaggerList,
} from '@/components/ui/RevealOnScroll'
import { SectionHeading } from '@/components/ui/SectionHeading'

import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/locales'
import { getSkills } from '@/lib/skills'

type SpecializationsProps = {
  readonly specializations: LocalizedPortfolioContent['specializations']
  readonly skills: LocalizedPortfolioContent['skills']
}

export const Specializations = ({ specializations, skills }: SpecializationsProps) => {
  const { t } = useLocale()

  return (
    <section
      id="specializations"
      aria-labelledby="specializations-title"
      className="scroll-mt-24 py-12 sm:py-16"
    >
      <Container>
        <RevealOnScroll>
          <SectionHeading
            id="specializations-title"
            index="02"
            title={t('specializations.title')}
            description={t('specializations.intro')}
          />
        </RevealOnScroll>

        <RevealStaggerList className="mt-6 grid gap-5 sm:grid-cols-2">
          {specializations.map((item) => (
            <RevealStaggerItem key={item.id}>
              <a
                href="#projects"
                aria-label={item.title}
                className="sw-lift sw-hover-gold sw-card-glow sw-card-vellum relative flex h-full flex-col rounded-[1.25rem] border border-border bg-surface/75 p-6 sm:p-7"
              >
                <span aria-hidden="true" className="sw-card-sheen" />
                <span className="sw-text-gold inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg">
                  <SkillIcon icon={item.iconKey} className="h-4 w-4" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-fg">
                  <LocaleText text={item.title} />
                </h3>
                <span aria-hidden="true" className="sw-rule mt-3 block h-px w-10 opacity-80" />
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  <LocaleText text={item.description} />
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {getSkills(skills, item.skillIds).map((skill) => (
                    <li key={skill.id}>
                      <SkillBadge icon={skill.iconKey} className="border-border/50">
                        {skill.name}
                      </SkillBadge>
                    </li>
                  ))}
                </ul>
              </a>
            </RevealStaggerItem>
          ))}
        </RevealStaggerList>
      </Container>
    </section>
  )
}
