import { motion, useReducedMotion } from 'motion/react'

import { Container } from '@/components/ui/Container'
import { SocialIcon } from '@/components/ui/icons/SocialIcon'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'
import { SOCIAL_LABEL_KEYS } from '@/lib/socials'

import { ThemeToggle } from '../components/ThemeToggle'

type HeroProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly hero: LocalizedPortfolioContent['hero']
  readonly isDark: boolean
  readonly onToggleTheme: () => void
}

export const Hero = ({ profile, hero, isDark, onToggleTheme }: HeroProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()

  const entrance = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.65,
      delay: reduceMotion ? 0 : delay,
      ease: 'easeOut' as const,
    },
  })

  return (
    <header className="relative flex min-h-dvh flex-col">
      <Container className="flex w-full max-w-6xl flex-1 flex-col justify-between py-10 sm:py-14">
        <motion.div
          {...entrance(0)}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.18em] text-muted uppercase"
        >
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-accent" />
          <span>{profile.role}</span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span>{formatPlace(profile.location)}</span>
        </motion.div>

        <div className="py-16 sm:py-20">
          <motion.h1
            {...entrance(0.08)}
            className="max-w-5xl text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-fg sm:text-6xl lg:text-7xl"
          >
            {hero.headline}
          </motion.h1>
          <motion.p
            {...entrance(0.18)}
            className="mt-8 max-w-xl text-base leading-relaxed text-muted"
          >
            {hero.intro}
          </motion.p>
        </div>

        <motion.div {...entrance(0.28)} className="flex items-end justify-between gap-6">
          <ul aria-label={t('hero.socialsLabel')} className="flex flex-wrap gap-3">
            {profile.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  {...externalLinkProps(social.href)}
                  aria-label={t(SOCIAL_LABEL_KEYS[social.iconKey])}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-base border border-border text-muted transition-[color,border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <SocialIcon icon={social.iconKey} className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-end gap-3">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

            <div aria-hidden="true" className="relative hidden h-14 w-4 overflow-hidden sm:block">
              <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-border" />
              <span className="em-cue-dot absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 bg-accent" />
            </div>
          </div>
        </motion.div>
      </Container>
    </header>
  )
}
