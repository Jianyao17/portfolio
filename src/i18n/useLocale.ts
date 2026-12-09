import { useContext } from 'react'

import { LocaleContext, type LocaleContextValue } from './locale-context'

export const useLocale = (): LocaleContextValue => {
  const context = useContext(LocaleContext)

  if (context === null) {
    throw new Error('useLocale must be used inside <LocaleProvider>')
  }

  return context
}
