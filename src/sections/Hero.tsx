import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '@/components/ui/Container'
import { LocaleText } from '@/components/ui/LocaleText'
import { SocialLinks } from '@/components/ui/SocialLinks'

import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { formatPlace } from '@/lib/format'
import { useLocale } from '@/i18n/locales'
import { cn } from '@/lib/cn'

type HeroProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly hero: LocalizedPortfolioContent['hero']
  readonly projects: LocalizedPortfolioContent['projects']
}

const SLIDE_INTERVAL_MS = 3000

type HeroShowcaseProps = {
  readonly projects: LocalizedPortfolioContent['projects']
  readonly reduceMotion: boolean | null
}

const HeroShowcase = ({ projects, reduceMotion }: HeroShowcaseProps) => {
  const { t } = useLocale()
  const showcaseRef = useRef<HTMLElement | null>(null)
  const isInView = useInView(showcaseRef, { amount: 0.1 })
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const projectCount = projects.length
  const safeIndex = projectCount > 0 ? activeIndex % projectCount : 0
  const currentProject = projects[safeIndex]

  useEffect(() => {
    if (projectCount <= 1 || paused || reduceMotion || !isInView) return

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projectCount)
    }, SLIDE_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [projectCount, paused, reduceMotion, isInView])

  if (!currentProject) return null

  return (
    <motion.figure
      ref={showcaseRef}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut', delay: reduceMotion ? 0 : 0.04 }}
      className="order-1 flex w-full flex-col lg:order-2 lg:h-full"
      aria-label={t('hero.showcaseLabel')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="group relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-2xl border border-border/25 bg-surface/35 lg:aspect-auto lg:min-h-0">
        <a
          href="#projects"
          aria-label={`${currentProject.title} — ${t('hero.viewProjects')}`}
          className="relative block h-full w-full px-12 py-3 sm:px-14 sm:py-4"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentProject.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
              className="relative flex h-full w-full items-center justify-center"
            >
              <div
                className="relative flex max-h-full max-w-full items-center justify-center"
                style={{
                  aspectRatio: `${currentProject.cover.width} / ${currentProject.cover.height}`,
                }}
              >
                <img
                  src={currentProject.cover.src}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-105 rounded-xl object-cover opacity-30 blur-xl will-change-transform"
                />
                <img
                  src={currentProject.cover.src}
                  alt={currentProject.cover.alt}
                  width={currentProject.cover.width}
                  height={currentProject.cover.height}
                  loading="eager"
                  className="sw-frame-shadow relative z-10 h-full w-full rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </a>

        {projectCount > 1 ? (
          <>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + projectCount) % projectCount)}
              aria-label={t('projects.previousImage')}
              className="absolute top-1/2 left-2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-surface/85 text-fg opacity-0 backdrop-blur-sm transition-all duration-200 group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-surface focus-visible:opacity-100"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % projectCount)}
              aria-label={t('projects.nextImage')}
              className="absolute top-1/2 right-2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-surface/85 text-fg opacity-0 backdrop-blur-sm transition-all duration-200 group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-surface focus-visible:opacity-100"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        ) : null}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 px-1">
        <a
          href="#projects"
          className="flex min-w-0 items-baseline gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <span className="sw-text-gold-ink font-mono text-xs tracking-[0.16em]">
            {String(safeIndex + 1).padStart(2, '0')}
          </span>
          <span className="truncate font-serif font-medium text-fg">
            <LocaleText text={currentProject.title} />
          </span>
        </a>

        {projectCount > 1 ? (
          <div
            role="group"
            aria-label={t('hero.showcaseLabel')}
            className="flex shrink-0 items-center gap-1.5"
          >
            {projects.map((project, index) => {
              const isActive = index === safeIndex
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${t('hero.selectProject')}: ${project.title}`}
                  aria-pressed={isActive}
                  className={cn(
                    'h-1.5 cursor-pointer rounded-full transition-all duration-300',
                    isActive ? 'sw-bg-gold w-5' : 'w-1.5 bg-fg/30 hover:bg-fg/55',
                  )}
                />
              )
            })}
          </div>
        ) : null}
      </div>
    </motion.figure>
  )
}

export const Hero = ({ profile, hero, projects }: HeroProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 0 : 0.45
  const showShowcase = __HERO_IMAGE__ === 'show' && projects.length > 0

  return (
    <header className="relative">
      <Container
        className={cn(
          'grid items-center gap-10 py-12 sm:py-16 lg:gap-10 lg:py-20',
          showShowcase
            ? 'lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch'
            : 'lg:grid-cols-1',
        )}
      >
        <div className="order-2 flex flex-col justify-center lg:order-1">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: 'easeOut', delay: reduceMotion ? 0 : 0 }}
          >
            <p className="sw-text-gold-ink flex items-center gap-2.5 text-xs font-medium tracking-[0.28em] uppercase">
              <span aria-hidden="true" className="sw-bg-gold h-1.5 w-1.5 rotate-45" />
              <LocaleText text={formatPlace(profile.location)} />
            </p>
            <h1 className="mt-5 flex font-serif text-3xl leading-[1.1] font-semibold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
              <LocaleText text={hero.headline} className="flex-1" />
            </h1>
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: 'easeOut', delay: reduceMotion ? 0 : 0.08 }}
            className="mt-5 flex text-base leading-relaxed text-muted"
          >
            <LocaleText text={hero.intro} className="flex-1" />
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: 'easeOut', delay: reduceMotion ? 0 : 0.12 }}
            className="mt-8 flex items-center gap-3"
          >
            <SocialLinks
              socials={profile.socials}
              variant="icon"
              ariaLabel={t('hero.socialsLabel')}
              className="flex flex-wrap gap-2"
            />
          </motion.div>
        </div>

        {showShowcase ? <HeroShowcase projects={projects} reduceMotion={reduceMotion} /> : null}
      </Container>
    </header>
  )
}
