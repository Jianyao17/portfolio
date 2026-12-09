import { describe, expect, it } from 'vitest'

import { portfolio } from './index'
import type { SectionId } from './types'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isLocalizedText = (value: unknown): value is { readonly id: string; readonly en: string } =>
  isRecord(value) && typeof value.id === 'string' && typeof value.en === 'string'

const isImageAsset = (value: Record<string, unknown>): boolean =>
  'src' in value && 'alt' in value && 'width' in value && 'height' in value

const isDateRange = (value: Record<string, unknown>): boolean => 'start' in value && 'end' in value

const ISO_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/

const collectViolations = (value: unknown, path: string, violations: string[]): void => {
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectViolations(item, `${path}[${index}]`, violations))
    return
  }

  if (!isRecord(value)) {
    return
  }

  if (isImageAsset(value)) {
    if (typeof value.src !== 'string' || value.src.length === 0) {
      violations.push(`${path}.src must be a non-empty string`)
    }
    if (typeof value.width !== 'number' || value.width <= 0) {
      violations.push(`${path}.width must be greater than 0`)
    }
    if (typeof value.height !== 'number' || value.height <= 0) {
      violations.push(`${path}.height must be greater than 0`)
    }

    for (const [key, child] of Object.entries(value)) {
      if (key === 'alt' && value.decorative === true) {
        continue
      }
      collectViolations(child, `${path}.${key}`, violations)
    }
    return
  }

  if (isDateRange(value)) {
    const start = typeof value.start === 'string' ? value.start : ''
    if (!ISO_MONTH.test(start)) {
      violations.push(`${path}.start must match YYYY-MM`)
    }

    if (value.end !== null) {
      const end = typeof value.end === 'string' ? value.end : ''
      if (!ISO_MONTH.test(end)) {
        violations.push(`${path}.end must match YYYY-MM`)
      } else if (start > end) {
        violations.push(`${path} start must not be after end`)
      }
    }
    return
  }

  if (isLocalizedText(value)) {
    if (value.id.trim().length === 0) {
      violations.push(`${path}.id must not be empty`)
    }
    if (value.en.trim().length === 0) {
      violations.push(`${path}.en must not be empty`)
    }
    return
  }

  for (const [key, child] of Object.entries(value)) {
    collectViolations(child, `${path}.${key}`, violations)
  }
}

const collections: readonly {
  readonly name: string
  readonly items: readonly { readonly id: string }[]
}[] = [
  { name: 'specializations', items: portfolio.specializations },
  { name: 'skills', items: portfolio.skills },
  { name: 'skillCategories', items: portfolio.skillCategories },
  { name: 'experiences', items: portfolio.experiences },
  { name: 'projects', items: portfolio.projects },
  { name: 'projectCategories', items: portfolio.projectCategories },
  { name: 'education', items: portfolio.education },
  { name: 'socials', items: portfolio.profile.socials },
]

describe('portfolio content integrity', () => {
  it('uses unique ids within every collection', () => {
    for (const { name, items } of collections) {
      const ids = items.map((item) => item.id)
      expect(new Set(ids).size, `${name} ids must be unique`).toBe(ids.length)
    }
  })

  it('references only known skill and category ids', () => {
    const skillIds = new Set(portfolio.skills.map((skill) => skill.id))
    const skillCategoryIds = new Set(portfolio.skillCategories.map((category) => category.id))
    const projectCategoryIds = new Set(portfolio.projectCategories.map((category) => category.id))

    for (const skill of portfolio.skills) {
      expect(
        skillCategoryIds.has(skill.categoryId),
        `skill ${skill.id} references unknown category ${skill.categoryId}`,
      ).toBe(true)
    }

    const skillReferences: readonly (readonly string[])[] = [
      ...portfolio.specializations.map((item) => item.skillIds),
      ...portfolio.experiences.map((item) => item.skillIds ?? []),
      ...portfolio.projects.map((item) => item.skillIds),
      ...portfolio.education.map((item) => item.credential?.skillIds ?? []),
    ]

    for (const ids of skillReferences) {
      for (const id of ids) {
        expect(skillIds.has(id), `unknown skill reference ${id}`).toBe(true)
      }
    }

    for (const project of portfolio.projects) {
      for (const id of project.categoryIds) {
        expect(
          projectCategoryIds.has(id),
          `project ${project.id} references unknown category ${id}`,
        ).toBe(true)
      }
    }
  })

  it('uses every project category in at least one project', () => {
    for (const category of portfolio.projectCategories) {
      expect(
        portfolio.projects.some((project) => project.categoryIds.includes(category.id)),
        `category ${category.id} is not used by any project`,
      ).toBe(true)
    }
  })

  it('resolves related project ids', () => {
    const projectIds = new Set(portfolio.projects.map((project) => project.id))

    for (const experience of portfolio.experiences) {
      if (experience.relatedProjectId !== undefined) {
        expect(
          projectIds.has(experience.relatedProjectId),
          `experience ${experience.id} references unknown project ${experience.relatedProjectId}`,
        ).toBe(true)
      }
    }
  })

  it('has valid localized text, images, and date ranges everywhere', () => {
    const violations: string[] = []
    collectViolations(portfolio, 'portfolio', violations)
    expect(violations).toEqual([])
  })

  it('declares a clean list of known sections', () => {
    const knownSections: readonly SectionId[] = [
      'hero',
      'specializations',
      'experience',
      'projects',
      'education',
    ]

    expect(new Set(portfolio.sections).size).toBe(portfolio.sections.length)
    for (const sectionId of portfolio.sections) {
      expect(knownSections.includes(sectionId), `unknown section ${sectionId}`).toBe(true)
    }
  })
})
