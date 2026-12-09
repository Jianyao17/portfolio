import { Container } from '@/components/ui/Container'
import type { Project } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'

type ProjectsProps = {
  readonly projects: readonly Project[]
}

export const Projects = ({ projects }: ProjectsProps) => {
  const { t } = useLocale()

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 sm:py-20">
      <Container>
        <h2 id="projects-title" className="text-2xl font-semibold text-fg">
          {t('baseline.projectsTitle')}
        </h2>
        <p className="mt-2 text-sm text-muted">{t('baseline.projectsIntro')}</p>

        {projects.length === 0 ? (
          <p className="mt-8 text-sm text-muted">{t('baseline.projectsEmpty')}</p>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.id}>
                <article className="flex h-full flex-col rounded-base border border-border bg-surface p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-base font-semibold text-fg">{project.title}</h3>
                    <span className="text-xs text-muted">{project.year}</span>
                  </div>
                  <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-2 py-0.5 text-xs text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.href ? (
                    <a
                      href={project.href}
                      className="mt-4 inline-flex w-fit text-sm font-medium text-accent underline-offset-4 hover:underline"
                    >
                      {t('baseline.openProject')}
                    </a>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}
