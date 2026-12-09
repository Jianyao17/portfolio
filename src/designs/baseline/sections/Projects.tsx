import { useState } from 'react'

import { Container } from '@/components/ui/Container'
import { SkillIcon } from '@/components/ui/icons/SkillIcon'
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
    <section id="projects" aria-labelledby="projects-title" className="py-16 sm:py-20">
      <Container>
        <h2 id="projects-title" className="text-2xl font-semibold text-fg">
          {t('projects.title')}
        </h2>
        <p className="mt-2 text-sm text-muted">{t('projects.intro')}</p>

        {usedCategories.length > 0 ? (
          <div className="mt-6" role="group" aria-label={t('projects.filterLabel')}>
            <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">
              {t('projects.filterLabel')}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selected.length === 0}
                onClick={() => setSelected([])}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  selected.length === 0
                    ? 'border-accent bg-accent text-accent-fg'
                    : 'border-border text-muted hover:text-fg',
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
                    'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                    selected.includes(category.id)
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-border text-muted hover:text-fg',
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {visibleProjects.length === 0 ? (
          <p className="mt-8 text-sm text-muted">{t('projects.empty')}</p>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {visibleProjects.map((project) => (
              <li key={project.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-base border border-border bg-surface">
                  <img
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={project.cover.width}
                    height={project.cover.height}
                    loading="lazy"
                    className="aspect-[8/5] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-semibold text-fg">{project.title}</h3>
                    {project.tagline ? (
                      <p className="mt-1 text-sm text-muted">{project.tagline}</p>
                    ) : null}
                    <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>

                    <ul className="mt-3 flex flex-wrap gap-2">
                      {getCategoryLabels(categories, project.categoryIds).map((label) => (
                        <li
                          key={label}
                          className="rounded-full border border-border px-2 py-0.5 text-xs text-muted"
                        >
                          {label}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {getSkills(skills, project.skillIds).map((skill) => (
                        <li
                          key={skill.id}
                          className="inline-flex items-center gap-1.5 rounded-full bg-bg px-2 py-0.5 text-xs text-muted"
                        >
                          <SkillIcon
                            icon={skill.iconKey}
                            className="h-3.5 w-3.5 shrink-0 text-muted"
                          />
                          {skill.name}
                        </li>
                      ))}
                    </ul>

                    {project.links && project.links.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-4">
                        {project.links.map((link) => (
                          <li key={link.href}>
                            <a
                              href={link.href}
                              {...externalLinkProps(link.href)}
                              className="text-sm font-medium text-accent underline-offset-4 hover:underline"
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
