import { SkipLink } from '@/components/ui/SkipLink'

import { PortfolioPage } from './PortfolioPage'
import { Providers } from './providers'

export const App = () => (
  <Providers>
    <SkipLink />
    <PortfolioPage />
  </Providers>
)
