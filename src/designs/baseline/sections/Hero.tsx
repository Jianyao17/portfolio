import { motion, useReducedMotion } from 'motion/react'

import { Container } from '@/components/ui/Container'
import type { LocalizedPortfolioContent } from '@/i18n/localize'

type HeroProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly hero: LocalizedPortfolioContent['hero']
}

export const Hero = ({ profile, hero }: HeroProps) => {
  const reduceMotion = useReducedMotion()
  const location = profile.location.country
    ? `${profile.location.city}, ${profile.location.country}`
    : profile.location.city

  return (
    <header className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
        >
          {hero.eyebrow ? (
            <p className="text-xs font-medium tracking-[0.25em] text-muted uppercase">
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            {hero.headline}
          </h1>
          <p className="mt-3 text-lg text-accent">{profile.role}</p>
          <p className="mt-6 max-w-xl text-base text-muted">{hero.intro}</p>
          <p className="mt-2 text-sm text-muted">{location}</p>

          {profile.avatar ? (
            <img
              src={profile.avatar.src}
              alt={profile.avatar.alt}
              width={profile.avatar.width}
              height={profile.avatar.height}
              className="mt-8 h-24 w-24 rounded-full border border-border object-cover"
            />
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            {hero.primaryCta ? (
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center rounded-base bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
              >
                {hero.primaryCta.label}
              </a>
            ) : null}
            {hero.secondaryCta ? (
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center rounded-base border border-border px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface"
              >
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
        </motion.div>
      </Container>
    </header>
  )
}
