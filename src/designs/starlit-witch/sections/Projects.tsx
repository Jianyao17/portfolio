import { useState } from 'react'

import { Container } from '@/components/ui/Container'
import { SkillIcon } from '@/components/ui/icons/SkillIcon'
import { SectionHeading } from '@/designs/starlit-witch/components/SectionHeading'
import type { ProjectCategoryId } from '@/content/types'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'
import { externalLinkProps } from '@/lib/links'
import { getCategoryLabels, getSkills } from '@/lib/skills'

type ProjectsProps = {
  readonly projects: LocalizedPortfolioContent['projects']
  readonly categories: LocalizedPortfolioContent['projectCategories']
  readonly skills: LocalizedPortfolioContent['skills']
}

const chipClass =
  'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-200'

export const Projects = ({ projects, categories, skills }: ProjectsProps) => {
  const { t } = useLocale()
  const [selected, setSelected] = useState<readonly ProjectCategoryId[]>([])

  const usedCategories = categories.filter((category) =>
    projects.some((project) => project.categoryIds.includes(category.id)),
  )

  const visibleProjects =
    selected.length === 0
      ? projects
      : projects.filter((project) =>
          project.categoryIds.some((categoryId) => selected.includes(categoryId)),
        )

  const toggleCategory = (categoryId: ProjectCategoryId) => {
    setSelected((current) =>
      current.includes(categoryId)
        ? current.filter((item) => item !== categoryId)
        : [...current, categoryId],
    )
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="projects-title" index="04" title={t('projects.title')} />
          <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-right">
            {t('projects.intro')}
          </p>
        </div>

        {usedCategories.length > 0 ? (
          <div className="mt-8" role="group" aria-label={t('projects.filterLabel')}>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selected.length === 0}
                onClick={() => setSelected([])}
                className={cn(
                  chipClass,
                  selected.length === 0
                    ? 'border-accent bg-accent text-accent-fg'
                    : 'border-border text-muted hover:border-accent hover:text-fg',
                )}
              >
                {t('projects.filterAll')}
              </button>
              {usedCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selected.includes(category.id)}
                  onClick={() => toggleCategory(category.id)}
                  className={cn(
                    chipClass,
                    selected.includes(category.id)
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-border text-muted hover:border-accent hover:text-fg',
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {visibleProjects.length === 0 ? (
          <p className="mt-10 text-sm text-muted">{t('projects.empty')}</p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {visibleProjects.map((project) => (
              <li key={project.id}>
                <article className="sw-lift sw-hover-gold flex h-full flex-col overflow-hidden rounded-base border border-border bg-surface">
                  <div className="sw-zoom group relative aspect-[8/5] overflow-hidden border-b border-border">
                    <img
                      src={project.cover.src}
                      alt={project.cover.alt}
                      width={project.cover.width}
                      height={project.cover.height}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="sw-cover-tint pointer-events-none absolute inset-0"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 rounded-[0.6rem] border border-border"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-serif text-xl font-semibold text-fg">{project.title}</h3>
                    {project.tagline ? (
                      <p className="mt-1 text-sm text-accent">{project.tagline}</p>
                    ) : null}
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {getCategoryLabels(categories, project.categoryIds).map((label) => (
                        <li
                          key={label}
                          className="sw-border-gold sw-text-gold-ink rounded-full border px-2.5 py-0.5 text-xs"
                        >
                          {label}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-2 flex flex-wrap gap-2">
                      {getSkills(skills, project.skillIds).map((skill) => (
                        <li
                          key={skill.id}
                          className="inline-flex items-center gap-1.5 rounded-full bg-bg px-2.5 py-1 text-xs text-muted"
                        >
                          <SkillIcon
                            icon={skill.iconKey}
                            className="sw-text-gold h-3.5 w-3.5 shrink-0"
                          />
                          {skill.name}
                        </li>
                      ))}
                    </ul>

                    {project.links && project.links.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-x-5">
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
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}
