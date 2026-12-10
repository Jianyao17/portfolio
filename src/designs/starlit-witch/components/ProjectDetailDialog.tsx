import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef } from 'react'

import { SkillBadge } from '@/components/ui/SkillBadge'
import { IconLink } from '@/designs/starlit-witch/components/IconLink'
import { LocaleText } from '@/designs/starlit-witch/components/LocaleText'
import { ZoomableImage } from '@/designs/starlit-witch/components/ZoomableImage'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { linkIcon } from '@/lib/links'
import { lockBodyScroll } from '@/lib/scroll-lock'
import { getCategoryLabels, getSkills } from '@/lib/skills'

type ProjectDetailDialogProps = {
  readonly project: LocalizedPortfolioContent['projects'][number]
  readonly categories: LocalizedPortfolioContent['projectCategories']
  readonly skills: LocalizedPortfolioContent['skills']
  readonly index: number
  readonly onClose: () => void
}

const Arrow = ({ direction }: { readonly direction: 'left' | 'right' }) => (
  <svg
    viewBox="0 0 16 16"
    aria-hidden="true"
    focusable="false"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d={direction === 'left' ? 'm10 4-4 4 4 4' : 'm6 4 4 4-4 4'} />
  </svg>
)

export const ProjectDetailDialog = ({
  project,
  categories,
  skills,
  index,
  onClose,
}: ProjectDetailDialogProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const mediaRef = useRef<HTMLDivElement | null>(null)

  const media = project.media ?? []

  const scrollMedia = (direction: -1 | 1) => {
    const track = mediaRef.current
    const item = track?.firstElementChild

    if (!track || !(item instanceof HTMLElement)) {
      return
    }

    track.scrollBy({
      left: direction * (item.getBoundingClientRect().width + 12),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    const releaseScroll = lockBodyScroll()

    document.addEventListener('keydown', handleKeyDown)
    closeRef.current?.focus()

    return () => {
      releaseScroll()
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
      className="fixed inset-0 z-40 flex items-start justify-center bg-bg/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
        className="sw-card-vellum relative mt-[10vh] max-h-[80dvh] w-full max-w-2xl [scrollbar-width:none] overflow-y-auto rounded-[1.25rem] border border-border bg-surface shadow-2xl [&::-webkit-scrollbar]:hidden"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t('ui.close')}
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/90 text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            focusable="false"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            className="h-4 w-4"
          >
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        </button>

        <div className="relative aspect-[8/5] overflow-hidden">
          <ZoomableImage
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            triggerClassName="absolute inset-0"
            className="h-full w-full object-cover"
          />
          <div aria-hidden="true" className="sw-cover-tint pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface/90 via-transparent to-transparent"
          />
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-3 font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">
            <span className="sw-text-gold-ink">{String(index).padStart(2, '0')}</span>
            <span className="text-right">
              <LocaleText text={getCategoryLabels(categories, project.categoryIds).join(' · ')} />
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
            <h2 id={titleId} className="font-serif text-2xl font-semibold text-fg">
              <LocaleText text={project.title} />
            </h2>

            {project.links && project.links.length > 0 ? (
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <IconLink
                      href={link.href}
                      icon={linkIcon(link.href, link.iconKey)}
                      label={link.label}
                    />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            <LocaleText text={project.description} />
          </p>

          <div className="mt-5">
            <h3 className="text-[0.7rem] font-medium tracking-[0.2em] text-muted uppercase">
              <LocaleText text={t('projects.technologies')} />
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {getSkills(skills, project.skillIds).map((skill) => (
                <li key={skill.id}>
                  <SkillBadge icon={skill.iconKey} className="border-border/50 bg-bg px-2">
                    {skill.name}
                  </SkillBadge>
                </li>
              ))}
            </ul>
          </div>

          {media.length > 0 ? (
            <div className="relative mt-5">
              <div
                ref={mediaRef}
                className="flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto [&::-webkit-scrollbar]:hidden"
              >
                {media.map((item) => (
                  <figure key={item.src} className="w-1/2 shrink-0 snap-start sm:w-1/3">
                    <ZoomableImage
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="aspect-[4/3] w-full rounded-base border border-border object-cover"
                    />
                  </figure>
                ))}
              </div>

              {media.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => scrollMedia(-1)}
                    aria-label={t('projects.previousImage')}
                    className="absolute top-1/2 left-2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/85 text-fg backdrop-blur transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    <Arrow direction="left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollMedia(1)}
                    aria-label={t('projects.nextImage')}
                    className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/85 text-fg backdrop-blur transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    <Arrow direction="right" />
                  </button>
                </>
              ) : null}
            </div>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  )
}
