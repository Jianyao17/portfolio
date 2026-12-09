import { motion, useReducedMotion } from 'motion/react'

import { Container } from '@/components/ui/Container'
import { SocialIcon } from '@/components/ui/icons/SocialIcon'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { externalLinkProps } from '@/lib/links'
import { SOCIAL_LABEL_KEYS } from '@/lib/socials'

type HeroProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly hero: LocalizedPortfolioContent['hero']
}

export const Hero = ({ profile, hero }: HeroProps) => {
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
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
            {hero.illustration ? (
              <img
                src={hero.illustration.src}
                alt={hero.illustration.alt}
                width={hero.illustration.width}
                height={hero.illustration.height}
                className="order-first mx-auto h-auto w-full max-w-xs sm:max-w-sm lg:order-2 lg:max-w-none"
              />
            ) : null}

            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
                {hero.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base text-muted">{hero.intro}</p>

              <ul aria-label={t('hero.socialsLabel')} className="mt-8 flex flex-wrap gap-3">
                {profile.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      {...externalLinkProps(social.href)}
                      aria-label={t(SOCIAL_LABEL_KEYS[social.iconKey])}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-base border border-border text-muted transition-colors hover:border-fg hover:text-fg"
                    >
                      <SocialIcon icon={social.iconKey} className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </Container>
    </header>
  )
}
