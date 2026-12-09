import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

import type { Locale } from '@/i18n/locales'

export type LocalizedText = Readonly<Record<Locale, string>>

export type DesignVariant = {
  readonly slug: string
  readonly name: LocalizedText
  readonly description: LocalizedText
  readonly tags: readonly LocalizedText[]
  readonly component: LazyExoticComponent<ComponentType>
}

const BaselineDesign = lazy(() =>
  import('@/designs/baseline').then((module) => ({ default: module.BaselineDesign })),
)

/**
 * Single source of truth for every design variant.
 *
 * To add a variant: create `src/designs/<slug>/index.tsx` with a named
 * component export, then append an entry here. Keep variants isolated — they
 * must not import from each other.
 */
export const designVariants: readonly DesignVariant[] = [
  {
    slug: 'baseline',
    name: { id: 'Baseline', en: 'Baseline' },
    description: {
      id: 'Varian referensi sederhana: hero, kisi proyek, dan footer.',
      en: 'A simple reference variant: hero, projects grid, and footer.',
    },
    tags: [
      { id: 'minimal', en: 'minimal' },
      { id: 'netral', en: 'neutral' },
      { id: 'referensi', en: 'reference' },
    ],
    component: BaselineDesign,
  },
]

export const getDesignVariant = (slug: string): DesignVariant | undefined =>
  designVariants.find((variant) => variant.slug === slug)
