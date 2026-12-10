import type { ReactNode } from 'react'
import type { SkillIconKey } from '@/content/types'

import { SkillIcon } from '@/components/ui/icons/SkillIcon'
import { cn } from '@/lib/cn'

type SkillBadgeProps = {
  readonly icon: SkillIconKey
  readonly children: ReactNode
  readonly className?: string
  readonly iconClassName?: string
}

/**
 * Shared skill badge: a filled, brand-coloured icon plus its label. Designs
 * restyle it through `className`; the icon colour is set by the variant tokens
 * through `data-skill` on the SVG.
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
