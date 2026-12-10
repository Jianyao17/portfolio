import { Container } from '@/components/ui/Container'
import { SkillBadge } from '@/components/ui/SkillBadge'
import { SkillIcon } from '@/components/icons/SkillIcon'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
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
      className="py-16 sm:py-20"
    >
      <Container>
        <h2 id="specializations-title" className="text-2xl font-semibold text-fg">
          {t('specializations.title')}
        </h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {specializations.map((item) => (
            <li key={item.id}>
              <a
                href="#projects"
                aria-label={item.title}
                className="flex h-full flex-col rounded-base border border-border bg-surface p-5"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-base border border-border bg-bg">
                  <SkillIcon icon={item.iconKey} className="h-4 w-4" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {getSkills(skills, item.skillIds).map((skill) => (
                    <li key={skill.id}>
                      <SkillBadge icon={skill.iconKey} className="px-2 py-0.5">
                        {skill.name}
                      </SkillBadge>
                    </li>
                  ))}
                </ul>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
