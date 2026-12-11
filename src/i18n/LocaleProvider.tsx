import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { portfolio } from '@/content'
import { dictionaries, type UiStringKey } from './dictionaries'
import { localizeContent } from './localize'
import {
  LocaleContext,
  persistLocale,
  resolveInitialLocale,
  type Locale,
  type LocaleContextValue,
} from './locales'

type LocaleProviderProps = {
  readonly children: ReactNode
}

export const LocaleProvider = ({ children }: LocaleProviderProps) => {
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = dictionaries[locale]['app.title']
    persistLocale(locale)
  }, [locale])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key: UiStringKey) => dictionaries[locale][key],
      content: localizeContent(portfolio, locale),
    }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
