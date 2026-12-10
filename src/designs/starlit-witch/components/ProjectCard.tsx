import { SkillBadge } from '@/components/ui/SkillBadge'
import { LocaleText } from '@/designs/starlit-witch/components/LocaleText'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { getCategoryLabels, getSkills } from '@/lib/skills'

type ProjectCardProps = {
  readonly project: LocalizedPortfolioContent['projects'][number]
  readonly categories: LocalizedPortfolioContent['projectCategories']
  readonly skills: LocalizedPortfolioContent['skills']
  readonly index: number
  readonly onOpen: () => void
}

export const ProjectCard = ({ project, categories, skills, index, onOpen }: ProjectCardProps) => {
  const { t } = useLocale()

  return (
    <article className="sw-lift sw-hover-gold sw-card-glow sw-card-vellum sw-zoom relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface/60 backdrop-blur-md">
      <span aria-hidden="true" className="sw-card-sheen" />
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${t('projects.viewDetail')}: ${project.title}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-[1.25rem]"
      />

      <div className="relative aspect-[8/5] overflow-hidden">
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div aria-hidden="true" className="sw-cover-tint pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface/75 via-transparent to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3 font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">
          <span className="sw-text-gold-ink">{String(index).padStart(2, '0')}</span>
          <span className="text-right">
            <LocaleText text={getCategoryLabels(categories, project.categoryIds).join(' · ')} />
          </span>
        </div>

        <h3 className="mt-3 font-serif text-xl font-semibold text-fg">
          <LocaleText text={project.title} />
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          <LocaleText text={project.description} />
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {getSkills(skills, project.skillIds).map((skill) => (
            <li key={skill.id}>
              <SkillBadge
                icon={skill.iconKey}
                className="border-border/50 bg-bg px-2 py-0.5 text-[0.7rem]"
                iconClassName="h-3 w-3"
              >
                {skill.name}
              </SkillBadge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
