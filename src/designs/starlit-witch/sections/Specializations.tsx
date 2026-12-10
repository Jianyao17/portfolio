import { Container } from '@/components/ui/Container'
import { SkillIcon } from '@/components/ui/icons/SkillIcon'
import { SectionHeading } from '@/designs/starlit-witch/components/SectionHeading'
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
      className="py-16 sm:py-24"
    >
      <Container>
        <SectionHeading id="specializations-title" index="02" title={t('specializations.title')} />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {specializations.map((item) => (
            <li key={item.id}>
              <article className="sw-lift sw-hover-gold flex h-full flex-col rounded-base border border-border bg-surface p-6 sm:p-7">
                <span className="sw-text-gold inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg">
                  <SkillIcon icon={item.iconKey} className="h-4 w-4" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-fg">{item.title}</h3>
                <span aria-hidden="true" className="sw-rule mt-3 block h-px w-10 opacity-80" />
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {getSkills(skills, item.skillIds).map((skill) => (
                    <li
                      key={skill.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-muted"
                    >
                      <SkillIcon
                        icon={skill.iconKey}
                        className="sw-text-gold h-3.5 w-3.5 shrink-0"
                      />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
