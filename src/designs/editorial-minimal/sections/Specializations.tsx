import { Container } from '@/components/ui/Container'
import { SkillIcon } from '@/components/ui/icons/SkillIcon'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { getSkills } from '@/lib/skills'

import { SectionHeading } from '../components/SectionHeading'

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
      className="py-20 sm:py-28"
    >
      <Container className="max-w-6xl">
        <SectionHeading id="specializations-title" index="01" title={t('specializations.title')} />

        <ol className="divide-y divide-border border-b border-border">
          {specializations.map((item, index) => (
            <li key={item.id}>
              <article className="group grid gap-4 py-8 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                <span className="font-mono text-[11px] tracking-[0.2em] text-muted transition-colors duration-200 ease-out group-hover:text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h3 className="text-xl font-medium tracking-tight text-fg transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
                  {getSkills(skills, item.skillIds).map((skill) => (
                    <li
                      key={skill.id}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
                    >
                      <SkillIcon
                        icon={skill.iconKey}
                        className="h-3.5 w-3.5 shrink-0 text-accent"
                      />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
