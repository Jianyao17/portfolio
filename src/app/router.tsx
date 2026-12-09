import { createBrowserRouter } from 'react-router-dom'

import { GalleryRoute, NotFoundRoute, PreviewRoute } from './routes/route-elements'
import { RootLayout } from './routes/RootLayout'

/**
 * Turns Vite's `BASE_URL` ("/", "/repo/") into a router basename
 * ("/" or "/repo") so routes work both at the domain root and on GitHub Pages
 * project sites.
 */
export const normalizeBasename = (baseUrl: string): string => {
  const trimmed = baseUrl.replace(/^\/+/, '').replace(/\/+$/, '')
  return trimmed === '' ? '/' : `/${trimmed}`
}

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      children: [
        { index: true, element: <GalleryRoute /> },
        { path: 'preview/:variant', element: <PreviewRoute /> },
        { path: '*', element: <NotFoundRoute /> },
      ],
    },
  ],
  { basename: normalizeBasename(import.meta.env.BASE_URL) },
)
