import type { ReactNode } from 'react'
import type { SkillIconKey } from '@/content/types'

import { SkillIcon } from '@/components/icons'
import { cn } from '@/lib/cn'

type SkillBadgeProps = {
  readonly icon: SkillIconKey
  readonly children: ReactNode
  readonly className?: string
  readonly iconClassName?: string
}

/**
 * Shared skill badge: an icon asset plus its label. Designs restyle it through
 * `className`; the icon colour follows the build-time icon style, so the badge
 * only controls the ink it inherits in `mono` mode.
 */
export const SkillBadge = ({ icon, children, className, iconClassName }: SkillBadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-1 text-xs text-muted',
      className,
    )}
  >
    <SkillIcon icon={icon} className={cn('h-3.5 w-3.5 shrink-0', iconClassName)} />
    {children}
  </span>
)
