import { motion, useReducedMotion } from 'motion/react'

import keyVisual from '@/assets/starlit-witch/key-visual.jpg'
import { Container } from '@/components/ui/Container'
import { LocaleText } from '@/designs/starlit-witch/components/LocaleText'
import { SocialLinks } from '@/designs/starlit-witch/components/SocialLinks'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPlace } from '@/lib/format-place'

type HeroProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly hero: LocalizedPortfolioContent['hero']
}

const Ornament = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth={0.8}
    className="sw-text-gold hidden h-14 w-14 opacity-70 sm:block"
  >
    <circle cx="32" cy="32" r="26" />
    <path d="M32 4v8M32 52v8M4 32h8M52 32h8" strokeLinecap="round" />
    <circle cx="32" cy="32" r="2" fill="currentColor" stroke="none" />
  </svg>
)

export const Hero = ({ profile, hero }: HeroProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 0 : 0.45

  return (
    <header className="relative">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16 lg:py-24">
        <div className="order-2 lg:order-1">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: 'easeOut', delay: reduceMotion ? 0 : 0 }}
          >
            <p className="sw-text-gold-ink flex items-center gap-2.5 text-xs font-medium tracking-[0.28em] uppercase">
              <span aria-hidden="true" className="sw-bg-gold h-1.5 w-1.5 rotate-45" />
              <LocaleText text={formatPlace(profile.location)} />
            </p>
            <h1 className="mt-5 max-w-[19ch] font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl">
              <LocaleText text={hero.headline} />
            </h1>
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: 'easeOut', delay: reduceMotion ? 0 : 0.08 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted"
          >
            <LocaleText text={hero.intro} />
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

        <motion.figure
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, ease: 'easeOut', delay: reduceMotion ? 0 : 0.04 }}
          className="relative order-1 mx-auto w-64 sm:w-72 lg:order-2 lg:w-full"
        >
          <span className="absolute -top-5 -left-5 sm:-top-6 sm:-left-6">
            <Ornament />
          </span>
          <div className="sw-hero-art sw-frame-shadow relative overflow-hidden rounded-[1.6rem] border border-border">
            <img
              src={keyVisual}
              alt=""
              width={1900}
              height={400}
              loading="eager"
              className="aspect-[4/5] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="sw-frame-wash pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="sw-frame-line pointer-events-none absolute inset-3 rounded-[1.1rem]"
            />
          </div>
        </motion.figure>
      </Container>
    </header>
  )
}
