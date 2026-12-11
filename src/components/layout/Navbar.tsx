import { cn } from '@/lib/cn'
import { setLocaleWaveOrigin } from '@/lib/locale-ripple'

import type { UiStringKey } from '@/i18n/dictionaries'
import { locales, type Locale } from '@/i18n/locales'
import { useLocale } from '@/i18n/locales'

import { Container } from '@/components/ui/Container'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LocaleText } from '@/components/ui/LocaleText'


const LOCALE_LABEL_KEYS: Record<Locale, UiStringKey> = {
  id: 'toolbar.useIndonesian',
  en: 'toolbar.useEnglish',
}

const StarMark = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M12 2.5 14.4 9.6 21.5 12 14.4 14.4 12 21.5 9.6 14.4 2.5 12 9.6 9.6Z" />
  </svg>
)

export const Navbar = () => {
  const { content, locale, setLocale, t } = useLocale()

  const links = [
    { href: '#experience', label: t('experience.title') },
    { href: '#projects', label: t('projects.title') },
    { href: '#education', label: t('education.title') },
  ]

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg">
      <Container className="grid grid-cols-[auto_1fr_auto] items-center gap-x-1 px-4 py-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-x-4 sm:px-8">
        <a
          href="#main-content"
          aria-label={content.profile.name}
          className="hidden items-center gap-2 justify-self-start sm:inline-flex"
        >
          <span className="sw-text-gold inline-flex h-7 w-7 items-center justify-center">
            <StarMark />
          </span>
          <span className="hidden font-serif text-sm font-semibold text-fg sm:inline">
            {content.profile.name}
          </span>
        </a>

        <nav
          aria-label={t('nav.primary')}
          className="flex min-w-0 items-center justify-start gap-0.5 sm:justify-center sm:gap-2"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-10 items-center rounded-full px-1.5 text-xs font-medium tracking-wide whitespace-nowrap text-muted transition-colors duration-200 hover:bg-surface hover:text-fg sm:px-3 sm:text-sm"
            >
              <LocaleText text={link.label} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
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
                'absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-accent transition-transform duration-300 ease-out motion-reduce:transition-none',
                locale === 'en' && 'translate-x-full',
              )}
            />
            {locales.map((value) => (
              <span
                key={value}
                lang={value}
                className={cn(
                  'relative z-10 inline-flex min-h-8 min-w-7 items-center justify-center px-1 text-[0.65rem] font-medium transition-colors duration-200 sm:min-w-9 sm:px-2 sm:text-xs',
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
