import { describe, expect, it } from 'vitest'

import { designVariants, getDesignVariant } from './registry'

describe('design registry', () => {
  it('uses unique slugs', () => {
    const slugs = designVariants.map((variant) => variant.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('registers the baseline reference variant', () => {
    const baseline = getDesignVariant('baseline')

    expect(baseline).toBeDefined()
    expect(baseline?.component).toBeDefined()
  })

  it('returns undefined for unknown slugs', () => {
    expect(getDesignVariant('does-not-exist')).toBeUndefined()
  })

  it('provides name, description, and tags in every locale', () => {
    for (const variant of designVariants) {
      expect(variant.name.id).not.toBe('')
      expect(variant.name.en).not.toBe('')
      expect(variant.description.id).not.toBe('')
      expect(variant.description.en).not.toBe('')
      expect(variant.tags.length).toBeGreaterThan(0)

      for (const tag of variant.tags) {
        expect(tag.id).not.toBe('')
        expect(tag.en).not.toBe('')
      }
    }
  })
})
