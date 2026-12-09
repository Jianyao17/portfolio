import { motion, useReducedMotion } from 'motion/react'

import { Container } from '@/components/ui/Container'
import type { Profile } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'

type HeroProps = {
  readonly profile: Profile
}

export const Hero = ({ profile }: HeroProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()

  return (
    <header className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
        >
          <p className="text-xs font-medium tracking-[0.25em] text-muted uppercase">
            {t('baseline.placeholder')}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg text-accent">{profile.role}</p>
          <p className="mt-6 max-w-xl text-base text-muted">{profile.tagline}</p>
          <p className="mt-2 text-sm text-muted">{profile.location}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center rounded-base bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              {t('baseline.viewWork')}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-base border border-border px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface"
            >
              {t('baseline.contact')}
            </a>
          </div>
        </motion.div>
      </Container>
    </header>
  )
}
