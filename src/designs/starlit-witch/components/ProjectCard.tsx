import { SkillBadge } from '@/components/ui/SkillBadge'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { externalLinkProps } from '@/lib/links'
import { getCategoryLabels, getSkills } from '@/lib/skills'

type ProjectCardProps = {
  readonly project: LocalizedPortfolioContent['projects'][number]
  readonly categories: LocalizedPortfolioContent['projectCategories']
  readonly skills: LocalizedPortfolioContent['skills']
  readonly index: number
}

export const ProjectCard = ({ project, categories, skills, index }: ProjectCardProps) => (
  <article className="sw-lift sw-hover-gold sw-card-glow sw-card-vellum sw-zoom relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface/60 backdrop-blur-md">
    <span aria-hidden="true" className="sw-card-sheen" />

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
          {getCategoryLabels(categories, project.categoryIds).join(' · ')}
        </span>
      </div>

      <h3 className="mt-3 font-serif text-xl font-semibold text-fg">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <ul className="flex flex-wrap gap-2">
          {getSkills(skills, project.skillIds).map((skill) => (
            <li key={skill.id}>
              <SkillBadge
                icon={skill.iconKey}
                className="border-transparent bg-bg px-2 py-0.5 text-[0.7rem]"
                iconClassName="h-3 w-3"
              >
                {skill.name}
              </SkillBadge>
            </li>
          ))}
        </ul>

        {project.links && project.links.length > 0 ? (
          <ul className="flex flex-wrap gap-x-4">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...externalLinkProps(link.href)}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  </article>
)
