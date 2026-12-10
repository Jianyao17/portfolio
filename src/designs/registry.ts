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

const EditorialMinimalDesign = lazy(() =>
  import('@/designs/editorial-minimal').then((module) => ({
    default: module.EditorialMinimalDesign,
  })),
)

const StarlitWitchDesign = lazy(() =>
  import('@/designs/starlit-witch').then((module) => ({ default: module.StarlitWitchDesign })),
)

const GridAresDesign = lazy(() =>
  import('@/designs/grid-ares').then((module) => ({ default: module.GridAresDesign })),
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
  {
    slug: 'editorial-minimal',
    name: { id: 'Editorial Minimal', en: 'Editorial Minimal' },
    description: {
      id: 'Kanvas editorial dengan tipografi besar, garis rambut, dan latar yang mengikuti kursor — tersedia tema terang dan gelap.',
      en: 'An editorial canvas with large type, hairline rules, and a pointer-reactive ground — in light and dark themes.',
    },
    tags: [
      { id: 'editorial', en: 'editorial' },
      { id: 'minimal', en: 'minimal' },
      { id: 'interaktif', en: 'interactive' },
    ],
    component: EditorialMinimalDesign,
  },
  {
    slug: 'starlit-witch',
    name: { id: 'Langit Berbintang', en: 'Starlit Witch' },
    description: {
      id: 'Krem dan midnight dengan key visual Silent Witch, garis emas, dan langit berbintang yang hidup saat tema gelap.',
      en: 'Parchment and midnight with Silent Witch key visuals, gold rules, and a living starfield in dark mode.',
    },
    tags: [
      { id: 'hangat', en: 'warm' },
      { id: 'ilustratif', en: 'illustrative' },
      { id: 'dua tema', en: 'two themes' },
    ],
    component: StarlitWitchDesign,
  },
  {
    slug: 'grid-ares',
    name: { id: 'Grid Ares', en: 'Grid Ares' },
    description: {
      id: 'Futurisme industrial ala Tron: Ares — hitam matte, garis merah-oranye, dan lantai grid perspektif.',
      en: 'Tron: Ares industrial futurism — matte black, red-orange light lines, and a perspective grid floor.',
    },
    tags: [
      { id: 'futuristik', en: 'futuristic' },
      { id: 'neon', en: 'neon' },
      { id: 'gelap', en: 'dark' },
    ],
    component: GridAresDesign,
  },
]

export const getDesignVariant = (slug: string): DesignVariant | undefined =>
  designVariants.find((variant) => variant.slug === slug)
