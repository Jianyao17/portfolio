import { Suspense } from 'react'
import { useParams } from 'react-router-dom'

import { PageFallback } from '@/components/ui/PageFallback'
import { getDesignVariant } from '@/designs/registry'
import { useLocale } from '@/i18n/useLocale'

import { NotFoundPage } from './NotFoundPage'

export const PreviewPage = () => {
  const { variant: slug } = useParams<{ variant: string }>()
  const { t } = useLocale()
  const variant = slug ? getDesignVariant(slug) : undefined

  if (!variant) {
    return <NotFoundPage />
  }

  const Design = variant.component

  return (
    <main id="main-content" data-variant={variant.slug} className="min-h-dvh bg-bg text-fg">
      <Suspense fallback={<PageFallback message={t('preview.loading')} className="min-h-dvh" />}>
        <Design />
      </Suspense>
    </main>
  )
}
