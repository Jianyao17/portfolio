import { SkillBadge } from '@/components/ui/SkillBadge'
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
        <li key={skill.id}>
          <SkillBadge
            icon={skill.iconKey}
            className="rounded-none border-border bg-bg px-2 py-1 font-mono text-[0.6rem] tracking-[0.02em]"
            iconClassName="h-3 w-3"
          >
            {skill.name}
          </SkillBadge>
        </li>
      ))}
    </ul>
  )
}
