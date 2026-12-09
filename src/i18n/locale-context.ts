import { createContext } from 'react'

import type { UiStringKey } from './dictionaries'
import type { LocalizedPortfolioContent } from './localize'
import type { Locale } from './locales'

export type LocaleContextValue = {
  readonly locale: Locale
  readonly setLocale: (locale: Locale) => void
  readonly t: (key: UiStringKey) => string
  readonly content: LocalizedPortfolioContent
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
