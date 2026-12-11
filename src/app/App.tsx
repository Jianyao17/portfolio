import { SkipLink } from '@/components/ui/SkipLink'
import { LocaleProvider } from '@/i18n/LocaleProvider'
import { PortfolioPage } from './PortfolioPage'

export const App = () => (
  <LocaleProvider>
    <SkipLink />
    <PortfolioPage />
  </LocaleProvider>
)
