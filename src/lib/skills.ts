import type { ProjectCategory, ProjectCategoryId, Skill, SkillId } from '@/content/types'
import type { Resolved } from '@/i18n/localize'

/** Display names for `skillIds`, in request order, skipping unknown ids. */
export const getSkillNames = (
  skills: readonly Skill[],
  skillIds: readonly SkillId[],
): readonly string[] =>
  skillIds.flatMap((id) => {
    const skill = skills.find((item) => item.id === id)
    return skill ? [skill.name] : []
  })

/** Localized labels for `categoryIds`, in request order, skipping unknown ids. */
export const getCategoryLabels = (
  categories: readonly Resolved<ProjectCategory>[],
  categoryIds: readonly ProjectCategoryId[],
): readonly string[] =>
  categoryIds.flatMap((id) => {
    const category = categories.find((item) => item.id === id)
    return category ? [category.label] : []
  })
