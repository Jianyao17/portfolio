import { Container } from '@/components/ui/Container'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { getSkillNames } from '@/lib/skills'
import { useLocale } from '@/i18n/useLocale'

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
              <article className="flex h-full flex-col rounded-base border border-border bg-surface p-5">
                <h3 className="text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {getSkillNames(skills, item.skillIds).map((name) => (
                    <li
                      key={name}
                      className="rounded-full border border-border px-2 py-0.5 text-xs text-muted"
                    >
                      {name}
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
