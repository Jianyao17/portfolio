import { Link } from 'react-router-dom'

import { Container } from '@/components/ui/Container'
import { designVariants } from '@/designs/registry'
import { useLocale } from '@/i18n/useLocale'

export const GalleryPage = () => {
  const { locale, t } = useLocale()

  return (
    <main id="main-content" className="min-h-dvh bg-bg text-fg">
      <Container className="py-16 sm:py-24">
        <header className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] text-muted uppercase">
            {t('gallery.eyebrow')}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t('gallery.title')}
          </h1>
          <p className="mt-4 text-base text-muted">{t('gallery.intro')}</p>
        </header>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {designVariants.map((variant) => (
            <li key={variant.slug}>
              <article className="flex h-full flex-col rounded-base border border-border bg-surface p-5">
                <h2 className="text-lg font-semibold text-fg">{variant.name[locale]}</h2>
                <p className="mt-2 flex-1 text-sm text-muted">{variant.description[locale]}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {variant.tags.map((tag) => (
                    <li
                      key={tag[locale]}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted"
                    >
                      {tag[locale]}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/preview/${variant.slug}`}
                  aria-label={`${t('gallery.openPreview')}: ${variant.name[locale]}`}
                  className="mt-6 inline-flex w-fit items-center rounded-base bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
                >
                  {t('gallery.openPreview')}
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  )
}
