import { Container } from '@/components/ui/Container'
import { SkillIcon } from '@/components/icons/SkillIcon'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'

import { SectionHeading } from '../components/SectionHeading'
import { SkillChips } from '../components/SkillChips'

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
      className="bg-bg py-20 sm:py-28"
    >
      <Container>
        <SectionHeading id="specializations-title" index="01" title={t('specializations.title')} />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {specializations.map((item, itemIndex) => (
            <li key={item.id}>
              <a
                href="#projects"
                aria-label={item.title}
                className="ga-clip group relative flex h-full flex-col border border-border bg-surface p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent motion-reduce:hover:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-4 w-4 origin-top-right scale-75 border-t border-r border-accent opacity-0 transition duration-200 group-hover:scale-100 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 origin-bottom-left scale-75 border-b border-l border-accent opacity-0 transition duration-200 group-hover:scale-100 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-border text-accent">
                    <SkillIcon icon={item.iconKey} className="h-4 w-4" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.6rem] tracking-[0.3em] text-muted"
                  >
                    01.{String(itemIndex + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-medium tracking-tight text-fg">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
                <SkillChips skills={skills} ids={item.skillIds} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
