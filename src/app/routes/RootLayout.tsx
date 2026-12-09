import { Outlet } from 'react-router-dom'

import { DevToolbar } from '@/components/dev/DevToolbar'
import { SkipLink } from '@/components/ui/SkipLink'

export const RootLayout = () => (
  <>
    <SkipLink />
    <Outlet />
    <DevToolbar />
  </>
)
