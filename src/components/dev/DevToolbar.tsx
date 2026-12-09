import type { ChangeEvent } from 'react'
import { Link, useLocation, useMatch, useNavigate } from 'react-router-dom'

import { designVariants } from '@/designs/registry'
import { locales } from '@/i18n/locales'
import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'

const VARIANT_ROUTE = '/preview/:variant'

export const DevToolbar = () => {
  const { locale, setLocale, t } = useLocale()
  const location = useLocation()
  const navigate = useNavigate()
  const match = useMatch(VARIANT_ROUTE)

  const chromeParam = new URLSearchParams(location.search).get('chrome')
  const isVisible = chromeParam === '0' ? false : chromeParam === '1' || import.meta.env.DEV

  if (!isVisible) {
    return null
  }

  const activeSlug = match?.params.variant ?? ''

  const handleVariantChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value === '') {
      return
    }

    navigate({ pathname: `/preview/${event.target.value}`, search: location.search })
  }

  return (
    <aside
      aria-label={t('toolbar.label')}
      className="fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3 py-2 text-xs text-fg shadow-lg backdrop-blur"
    >
      <fieldset className="flex items-center gap-1">
        <legend className="sr-only">{t('toolbar.language')}</legend>
        {locales.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={locale === value}
            aria-label={value === 'id' ? t('toolbar.useIndonesian') : t('toolbar.useEnglish')}
            onClick={() => setLocale(value)}
            className={cn(
              'rounded-full px-2 py-1 font-medium',
              locale === value ? 'bg-accent text-accent-fg' : 'text-muted hover:text-fg',
            )}
          >
            {value === 'id' ? t('toolbar.localeId') : t('toolbar.localeEn')}
          </button>
        ))}
      </fieldset>

      <span aria-hidden="true" className="h-4 w-px bg-border" />

      <label htmlFor="dev-variant" className="sr-only">
        {t('toolbar.variant')}
      </label>
      <select
        id="dev-variant"
        value={activeSlug}
        onChange={handleVariantChange}
        className="rounded-full border border-border bg-bg px-2 py-1 text-xs text-fg"
      >
        <option value="" disabled>
          {t('toolbar.variantPlaceholder')}
        </option>
        {designVariants.map((variant) => (
          <option key={variant.slug} value={variant.slug}>
            {variant.name[locale]}
          </option>
        ))}
      </select>

      <Link
        to={{ pathname: '/', search: location.search }}
        className="rounded-full px-2 py-1 font-medium text-muted hover:text-fg"
      >
        {t('toolbar.galleryLink')}
      </Link>
    </aside>
  )
}
