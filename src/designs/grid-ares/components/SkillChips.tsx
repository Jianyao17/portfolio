import { SkillIcon } from '@/components/ui/icons/SkillIcon'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { getSkills } from '@/lib/skills'

type SkillChipsProps = {
  readonly skills: LocalizedPortfolioContent['skills']
  readonly ids: readonly string[]
}

export const SkillChips = ({ skills, ids }: SkillChipsProps) => {
  const resolved = getSkills(skills, ids)

  if (resolved.length === 0) {
    return null
  }

  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {resolved.map((skill) => (
        <li
          key={skill.id}
          className="inline-flex items-center gap-1.5 border border-border bg-bg px-2 py-1 font-mono text-[0.6rem] tracking-[0.02em] text-muted"
        >
          <SkillIcon icon={skill.iconKey} className="h-3 w-3 shrink-0 text-accent/80" />
          {skill.name}
        </li>
      ))}
    </ul>
  )
}
