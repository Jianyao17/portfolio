import { useLocale } from '@/i18n/useLocale'

export const SkipLink = () => {
  const { t } = useLocale()

  return (
    <a
      href="#main-content"
      className="sr-only rounded-base bg-surface px-4 py-2 text-sm font-medium text-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      {t('a11y.skipToContent')}
    </a>
  )
}
