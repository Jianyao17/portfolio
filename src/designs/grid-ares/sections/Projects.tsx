import { useState } from 'react'

import { Container } from '@/components/ui/Container'
import type { ProjectCategoryId } from '@/content/types'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'
import { externalLinkProps } from '@/lib/links'
import { getCategoryLabels } from '@/lib/skills'

import { SectionHeading } from '../components/SectionHeading'
import { SkillChips } from '../components/SkillChips'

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

  const filterClass = (active: boolean): string =>
    cn(
      'inline-flex min-h-11 items-center border px-3.5 font-mono text-[0.65rem] tracking-[0.04em] transition-colors duration-150',
      active
        ? 'border-accent bg-accent text-accent-fg'
        : 'border-border bg-surface text-muted hover:border-accent hover:text-fg',
    )

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-bg py-20 sm:py-28">
      <Container>
        <SectionHeading id="projects-title" index="03" title={t('projects.title')} />
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">{t('projects.intro')}</p>

        {usedCategories.length > 0 ? (
          <div className="mt-8">
            <p
              id="projects-filter-label"
              className="font-mono text-[0.55rem] tracking-[0.28em] text-muted uppercase"
            >
              {t('projects.filterLabel')}
            </p>
            <div
              role="group"
              aria-labelledby="projects-filter-label"
              className="mt-2 flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={selected.length === 0}
                onClick={() => setSelected([])}
                className={filterClass(selected.length === 0)}
              >
                {t('projects.filterAll')}
              </button>
              {usedCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selected.includes(category.id)}
                  onClick={() => toggleCategory(category.id)}
                  className={filterClass(selected.includes(category.id))}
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
          <ol className="mt-10 space-y-6">
            {visibleProjects.map((project) => {
              const sourceIndex = projects.findIndex((item) => item.id === project.id)
              const indexLabel = `03.${String(sourceIndex + 1).padStart(2, '0')}`

              return (
                <li key={project.id}>
                  <article className="ga-clip group grid border border-border bg-surface transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent motion-reduce:hover:translate-y-0 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
                    <div className="relative isolate overflow-hidden border-b border-border lg:border-r lg:border-b-0">
                      <img
                        src={project.cover.src}
                        alt={project.cover.alt}
                        width={project.cover.width}
                        height={project.cover.height}
                        loading="lazy"
                        className="aspect-[8/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                      />
                      <span
                        aria-hidden="true"
                        className="ga-tint pointer-events-none absolute inset-0 transition-opacity duration-200 group-hover:opacity-0"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 border border-border"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 left-3 border border-border bg-bg px-2 py-1 font-mono text-[0.6rem] tracking-[0.18em] text-accent"
                      >
                        {indexLabel}
                      </span>
                    </div>

                    <div className="flex flex-col p-6 sm:p-8">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                        <h3 className="text-xl font-semibold tracking-tight text-fg">
                          {project.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[0.6rem] tracking-[0.18em] text-muted"
                        >
                          {indexLabel}
                        </span>
                      </div>

                      {project.tagline ? (
                        <p className="mt-1.5 font-mono text-[0.65rem] tracking-[0.02em] text-accent">
                          {project.tagline}
                        </p>
                      ) : null}

                      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                        {project.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {getCategoryLabels(categories, project.categoryIds).map((label) => (
                          <li
                            key={label}
                            className="border border-border bg-bg px-2 py-1 font-mono text-[0.6rem] tracking-[0.04em] text-muted"
                          >
                            {label}
                          </li>
                        ))}
                      </ul>

                      <SkillChips skills={skills} ids={project.skillIds} />

                      {project.links && project.links.length > 0 ? (
                        <ul className="mt-5 flex flex-wrap gap-4">
                          {project.links.map((link) => (
                            <li key={link.href}>
                              <a
                                href={link.href}
                                {...externalLinkProps(link.href)}
                                className="hover:text-ember inline-flex min-h-11 items-center font-mono text-[0.6rem] tracking-[0.18em] text-accent uppercase transition-colors"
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
              )
            })}
          </ol>
        )}
      </Container>
    </section>
  )
}
