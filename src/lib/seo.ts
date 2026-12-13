import type { Locale } from '@/i18n/locales'

const OG_LOCALES: Record<Locale, string> = {
  id: 'id_ID',
  en: 'en_US',
}

const upsertMeta = (
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void => {
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

/** Keeps `<html lang>`, `<title>`, and SEO meta tags in sync with the active locale. */
export const syncDocumentSeo = (locale: Locale, title: string, description: string): void => {
  document.documentElement.lang = locale
  document.title = title

  upsertMeta('meta[name="description"]', 'name', 'description', description)
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title)
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
  upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', OG_LOCALES[locale])
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
}
