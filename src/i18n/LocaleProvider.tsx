import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { portfolio } from '@/content'

import { localizeContent } from './localize'
import { LocaleContext, type LocaleContextValue } from './locale-context'
import { persistLocale, resolveInitialLocale } from './locale-storage'
import { dictionaries, type UiStringKey } from './dictionaries'
import type { Locale } from './locales'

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
