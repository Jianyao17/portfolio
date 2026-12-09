import { defaultLocale, isLocale, type Locale } from './locales'

export const LOCALE_STORAGE_KEY = 'portfolio.locale'

/** Reads `?lang=` from a query string; the highest-priority source. */
export const readQueryLocale = (search: string): Locale | null => {
  const value = new URLSearchParams(search).get('lang')
  return isLocale(value) ? value : null
}

/** Reads the persisted locale. Storage access can throw in locked-down browsers. */
export const readStoredLocale = (): Locale | null => {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(stored) ? stored : null
  } catch {
    return null
  }
}

/** Resolution order: `?lang=` query param, then localStorage, then the default locale. */
export const resolveInitialLocale = (): Locale =>
  readQueryLocale(window.location.search) ?? readStoredLocale() ?? defaultLocale

export const persistLocale = (locale: Locale): void => {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Storage may be unavailable (private mode); the in-memory locale still works.
  }
}
