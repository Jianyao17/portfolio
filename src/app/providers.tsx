import type { ReactNode } from 'react'

import { LocaleProvider } from '@/i18n/LocaleProvider'

type ProvidersProps = {
  readonly children: ReactNode
}

export const Providers = ({ children }: ProvidersProps) => (
  <LocaleProvider>{children}</LocaleProvider>
)
