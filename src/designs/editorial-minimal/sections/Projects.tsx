import { useState } from 'react'

import { Container } from '@/components/ui/Container'
import { SkillIcon } from '@/components/ui/icons/SkillIcon'
import type { ProjectCategoryId } from '@/content/types'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'
import { externalLinkProps } from '@/lib/links'
import { getCategoryLabels, getSkills } from '@/lib/skills'

import { SectionHeading } from '../components/SectionHeading'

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

  const filterChip =
    'inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200 ease-out'

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <Container className="max-w-6xl">
        <SectionHeading id="projects-title" index="03" title={t('projects.title')} />
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">{t('projects.intro')}</p>

        {usedCategories.length > 0 ? (
          <div
            role="group"
            aria-label={t('projects.filterLabel')}
            className="mt-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              aria-pressed={selected.length === 0}
              onClick={() => setSelected([])}
              className={cn(
                filterChip,
                selected.length === 0
                  ? 'border-accent bg-accent text-accent-fg'
                  : 'border-border text-muted hover:border-fg hover:text-fg',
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
                  filterChip,
                  selected.includes(category.id)
                    ? 'border-accent bg-accent text-accent-fg'
                    : 'border-border text-muted hover:border-fg hover:text-fg',
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        ) : null}

        {visibleProjects.length === 0 ? (
          <p className="mt-10 border-t border-border pt-8 text-sm text-muted">
            {t('projects.empty')}
          </p>
        ) : (
          <ol className="mt-10 divide-y divide-border border-t border-b border-border">
            {visibleProjects.map((project, index) => (
              <li key={project.id}>
                <article className="group grid gap-6 py-10 md:grid-cols-[minmax(0,1fr)_19rem] md:items-start md:gap-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                      <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
                      <span aria-hidden="true" className="text-border">
                        /
                      </span>
                      <span>{getCategoryLabels(categories, project.categoryIds).join(' · ')}</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-medium tracking-tight text-fg transition-colors duration-200 ease-out group-hover:text-accent sm:text-3xl">
                      {project.title}
                    </h3>
                    {project.tagline ? (
                      <p className="mt-1 text-sm text-muted">{project.tagline}</p>
                    ) : null}
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                      {getSkills(skills, project.skillIds).map((skill) => (
                        <li
                          key={skill.id}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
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
                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                        {project.links.map((link) => (
                          <li key={link.href}>
                            <a
                              href={link.href}
                              {...externalLinkProps(link.href)}
                              className="inline-flex min-h-11 items-center gap-1.5 text-sm text-fg underline decoration-border underline-offset-4 transition-colors duration-200 ease-out hover:text-accent hover:decoration-accent"
                            >
                              {link.label}
                              <svg
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                                focusable="false"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.5}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
                              >
                                <path d="M5 11 11 5" />
                                <path d="M5.5 5H11v5.5" />
                              </svg>
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="overflow-hidden rounded-base border border-border bg-surface">
                    <img
                      src={project.cover.src}
                      alt={project.cover.alt}
                      width={project.cover.width}
                      height={project.cover.height}
                      loading="lazy"
                      className="aspect-[8/5] w-full object-cover grayscale transition-[filter] duration-200 ease-out group-hover:grayscale-0"
                    />
                  </div>
                </article>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </section>
  )
}
