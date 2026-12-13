import { motion, useScroll } from 'motion/react'

import { cn } from '@/lib/cn'
import { setLocaleWaveOrigin } from '@/lib/locale-ripple'

import type { UiStringKey } from '@/i18n/dictionaries'
import { locales, type Locale } from '@/i18n/locales'
import { useLocale } from '@/i18n/locales'

import { Container } from '@/components/ui/Container'
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LocaleText } from '@/components/ui/LocaleText'

const LOCALE_LABEL_KEYS: Record<Locale, UiStringKey> = {
  id: 'toolbar.useIndonesian',
  en: 'toolbar.useEnglish',
}

export const Navbar = () => {
  const { content, locale, setLocale, t } = useLocale()
  const { scrollYProgress } = useScroll()

  const links = [
    { href: '#experience', label: t('experience.title') },
    { href: '#projects', label: t('projects.title') },
    { href: '#education', label: t('education.title') },
  ]

  // "ariefwt.dev" is rendered with the dot in the accent colour.
  const domain = content.profile.domain
  const domainDot = domain.indexOf('.')
  const brandName = domainDot === -1 ? domain : domain.slice(0, domainDot)
  const brandTld = domainDot === -1 ? null : domain.slice(domainDot + 1)

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg">
      <motion.span
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="sw-bg-gold pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left opacity-75"
      />
      <Container className="grid grid-cols-[1fr_auto] items-center gap-x-1 px-4 py-3 sm:gap-x-4 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#main-content"
          aria-label={content.profile.name}
          className="group hidden min-h-10 items-center gap-2 justify-self-start rounded-md md:inline-flex"
        >
          <span
            aria-hidden="true"
            className="sw-bg-gold h-1.5 w-1.5 shrink-0 rotate-45 transition-transform duration-300 group-hover:rotate-90 motion-reduce:transition-none"
          />
          <span className="font-serif text-base font-semibold tracking-tight text-fg">
            {brandName}
            {brandTld === null ? null : (
              <>
                <span className="text-accent">.</span>
                <span className="font-normal text-muted transition-colors duration-200 group-hover:text-fg">
                  {brandTld}
                </span>
              </>
            )}
          </span>
        </a>

        <nav
          aria-label={t('nav.primary')}
          className="flex min-w-0 items-center justify-start gap-0.5 sm:gap-2 md:justify-center"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-10 items-center rounded-full px-2 text-sm font-medium tracking-wide whitespace-nowrap text-muted transition-colors duration-200 hover:bg-surface hover:text-fg sm:px-3"
            >
              <LocaleText text={link.label} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <ScrollToTopButton className="fixed right-4 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.25rem)] z-40 sm:right-6 sm:bottom-6 sm:h-11 sm:w-11 sm:[&_svg]:h-5 sm:[&_svg]:w-5" />

          <ThemeToggle className="max-sm:fixed max-sm:right-4 max-sm:bottom-[max(1rem,env(safe-area-inset-bottom))] max-sm:z-40 max-sm:h-14 max-sm:w-14 max-sm:rounded-full max-sm:border-border max-sm:bg-surface max-sm:shadow-lg sm:h-9 sm:w-9 sm:rounded-full sm:bg-surface max-sm:[&_svg]:h-7 max-sm:[&_svg]:w-7" />

          <button
            type="button"
            onClick={(event) => {
              setLocaleWaveOrigin(event.currentTarget)
              setLocale(locale === 'id' ? 'en' : 'id')
            }}
            aria-label={t(locale === 'id' ? LOCALE_LABEL_KEYS.en : LOCALE_LABEL_KEYS.id)}
            className="relative inline-flex cursor-pointer items-center rounded-full border border-border bg-surface p-0.5"
          >
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-0.5 left-0.5 aspect-square h-7 rounded-full bg-accent transition-transform duration-300 ease-out motion-reduce:transition-none sm:h-8',
                locale === 'en' && 'translate-x-full',
              )}
            />
            {locales.map((value) => (
              <span
                key={value}
                lang={value}
                className={cn(
                  'relative z-10 inline-flex h-7 w-7 items-center justify-center text-[0.7rem] font-medium transition-colors duration-200 sm:h-8 sm:w-8 sm:text-xs',
                  locale === value ? 'text-accent-fg' : 'text-muted',
                )}
              >
                {value.toUpperCase()}
              </span>
            ))}
          </button>
        </div>
      </Container>
    </header>
  )
}
