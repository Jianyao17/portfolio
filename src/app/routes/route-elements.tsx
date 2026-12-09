import { lazy, Suspense, type ReactElement } from 'react'

import { PageFallback } from '@/components/ui/PageFallback'

const GalleryPage = lazy(() =>
  import('./GalleryPage').then((module) => ({ default: module.GalleryPage })),
)
const PreviewPage = lazy(() =>
  import('./PreviewPage').then((module) => ({ default: module.PreviewPage })),
)
const NotFoundPage = lazy(() =>
  import('./NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)

const withFallback = (element: ReactElement): ReactElement => (
  <Suspense fallback={<PageFallback className="min-h-[50vh]" />}>{element}</Suspense>
)

export const GalleryRoute = () => withFallback(<GalleryPage />)

export const PreviewRoute = () => withFallback(<PreviewPage />)

export const NotFoundRoute = () => withFallback(<NotFoundPage />)
