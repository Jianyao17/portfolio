import { createContext } from 'react'

import type { PortfolioContent } from '@/content/types'

import type { UiStringKey } from './dictionaries'
import type { Locale } from './locales'

export type LocaleContextValue = {
  readonly locale: Locale
  readonly setLocale: (locale: Locale) => void
  readonly t: (key: UiStringKey) => string
  readonly content: PortfolioContent
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
