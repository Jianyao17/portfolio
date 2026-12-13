import { describe, expect, it } from 'vitest'

import { portfolio } from '@/content'

import { localizeContent } from './localize'

describe('localizeContent', () => {
  it('resolves nested localized text for Indonesian', () => {
    const content = localizeContent(portfolio, 'id')

    expect(content.profile.role).toBe(portfolio.profile.role.id)
    expect(content.hero.headline).toBe(portfolio.hero.headline.id)
    expect(content.specializations[0]?.title).toBe(portfolio.specializations[0]?.title.id)
    expect(content.projects[0]?.cover.alt).toBe(portfolio.projects[0]?.cover.alt.id)
    expect(content.projects[0]?.links?.[0]?.label).toBe(portfolio.projects[0]?.links?.[0]?.label.id)
    expect(content.experiences[0]?.highlights?.[0]).toBe(
      portfolio.experiences[0]?.highlights?.[0]?.id,
    )
  })

  it('resolves the English text', () => {
    const content = localizeContent(portfolio, 'en')

    expect(content.profile.role).toBe(portfolio.profile.role.en)
    expect(content.hero.intro).toBe(portfolio.hero.intro.en)
    expect(content.education[0]?.title).toBe(portfolio.education[0]?.title.en)
    expect(content.education[1]?.credential?.url).toBe(portfolio.education[1]?.credential?.url)
  })

  it('preserves non-text values and optional fields', () => {
    const content = localizeContent(portfolio, 'id')

    expect(content.schemaVersion).toBe(1)
    expect(content.profile.avatar?.width).toBe(portfolio.profile.avatar?.width)
    expect(typeof content.profile.avatar?.width).toBe('number')
    expect(content.projects[0]?.categoryIds).toEqual(portfolio.projects[0]?.categoryIds)

    const experience = content.experiences[0]
    expect(experience?.period.end).toBe(portfolio.experiences[0]?.period.end)
    expect(typeof experience?.period.end).toBe('string')

    const educationWithoutCredential = content.education.find(
      (item) => item.credential === undefined,
    )
    expect(educationWithoutCredential).toBeDefined()
    expect(educationWithoutCredential?.credential).toBeUndefined()
  })

  it('does not mutate the source content', () => {
    const snapshot = structuredClone(portfolio)

    localizeContent(portfolio, 'en')

    expect(portfolio).toEqual(snapshot)
    expect(typeof portfolio.profile.role).toBe('object')
    expect(typeof portfolio.projects[0]?.cover.alt).toBe('object')
  })
})
