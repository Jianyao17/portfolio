import { motion, useReducedMotion } from 'motion/react'

import { Container } from '@/components/ui/Container'
import { SocialIcon } from '@/components/ui/icons/SocialIcon'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'
import { SOCIAL_LABEL_KEYS } from '@/lib/socials'

import { GridBackground } from '../components/GridBackground'

type HeroProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly hero: LocalizedPortfolioContent['hero']
}

export const Hero = ({ profile, hero }: HeroProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()

  return (
    <header className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-bg">
      <GridBackground />
      <div
        aria-hidden="true"
        className="ga-scrim pointer-events-none absolute inset-x-0 top-0 z-0"
      />

      <Container className="relative z-10">
        <div className="flex items-center justify-between border-b border-border py-4 font-mono text-[0.6rem] tracking-[0.28em] text-muted uppercase">
          <span>{formatPlace(profile.location)}</span>
          <span aria-hidden="true" className="text-accent">
            00 /
          </span>
        </div>
      </Container>

      <Container className="relative z-10 flex flex-1 flex-col pt-8 pb-[20dvh] sm:[@media(max-height:860px)]:pt-6">
        {reduceMotion ? null : (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-10 left-0 w-px bg-linear-to-b from-transparent via-accent/50 to-transparent"
            initial={{ x: '-10vw', opacity: 0 }}
            animate={{ x: '110vw', opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.5, delay: 0.2, ease: 'easeInOut' }}
          />
        )}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          className="my-auto max-w-4xl"
        >
          <p className="font-mono text-[0.65rem] tracking-[0.24em] text-accent uppercase">
            {profile.role}
          </p>

          <h1 className="mt-6 max-w-[20ch] text-4xl leading-[1.04] font-semibold tracking-[-0.02em] text-balance text-fg sm:text-5xl lg:text-6xl sm:[@media(max-height:860px)]:mt-4">
            {hero.headline}
          </h1>

          <motion.span
            aria-hidden="true"
            className="mt-8 block h-px w-full max-w-xs origin-left bg-accent sm:[@media(max-height:860px)]:mt-5"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          />

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:[@media(max-height:860px)]:mt-4 sm:[@media(max-height:860px)]:leading-snug">
            {hero.intro}
          </p>

          <div className="mt-10 flex items-end justify-between gap-6 sm:[@media(max-height:860px)]:mt-6">
            <ul aria-label={t('hero.socialsLabel')} className="flex flex-wrap gap-2">
              {profile.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    {...externalLinkProps(social.href)}
                    aria-label={t(SOCIAL_LABEL_KEYS[social.iconKey])}
                    className="group relative inline-flex h-11 w-11 items-center justify-center text-muted transition-colors duration-200 hover:text-accent"
                  >
                    <span
                      aria-hidden="true"
                      className="ga-clip-sm absolute inset-0 border border-border bg-surface transition-colors duration-200 group-hover:border-accent"
                    />
                    <SocialIcon icon={social.iconKey} className="relative h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#specializations"
              aria-label={t('specializations.title')}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center text-muted transition-colors duration-200 hover:text-accent"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </a>
          </div>
        </motion.div>
      </Container>

      <div aria-hidden="true" className="relative z-10 h-14 border-t border-border bg-bg" />
    </header>
  )
}
