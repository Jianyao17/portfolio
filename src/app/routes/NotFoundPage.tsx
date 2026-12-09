import { Link } from 'react-router-dom'

import { Container } from '@/components/ui/Container'
import { useLocale } from '@/i18n/useLocale'

export const NotFoundPage = () => {
  const { t } = useLocale()

  return (
    <main id="main-content" className="flex min-h-dvh items-center bg-bg text-fg">
      <Container className="py-16">
        <p className="text-xs font-medium tracking-[0.25em] text-muted uppercase">
          {t('notFound.eyebrow')}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t('notFound.title')}
        </h1>
        <p className="mt-4 max-w-md text-sm text-muted">{t('notFound.body')}</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-base bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
        >
          {t('notFound.backToGallery')}
        </Link>
      </Container>
    </main>
  )
}
