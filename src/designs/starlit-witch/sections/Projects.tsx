import { useState } from 'react'

import { Container } from '@/components/ui/Container'
import { ProjectCard } from '@/designs/starlit-witch/components/ProjectCard'
import { SectionHeading } from '@/designs/starlit-witch/components/SectionHeading'
import type { ProjectCategoryId } from '@/content/types'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'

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
            {visibleProjects.map((project) => {
              const sourceIndex = projects.findIndex((item) => item.id === project.id) + 1

              return (
                <li key={project.id}>
                  <ProjectCard
                    project={project}
                    categories={categories}
                    skills={skills}
                    index={sourceIndex}
                  />
                </li>
              )
            })}
          </ul>
        )}
      </Container>
    </section>
  )
}
