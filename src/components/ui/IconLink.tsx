import { SocialIcon } from '@/components/icons'
import { LocaleText } from '@/components/ui/LocaleText'
import { cn } from '@/lib/cn'
import { externalLinkProps } from '@/lib/links'
import type { IconKey } from '@/content/types'

type IconLinkProps = {
  readonly href: string
  readonly icon: IconKey
  readonly label: string
  readonly showExternalArrow?: boolean
}

type FilledGlobeProps = {
  readonly className?: string
}

/** Solid globe used for web links; the meridians are cut out of the fill. */
const FilledGlobe = ({ className }: FilledGlobeProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
    <circle cx="12" cy="12" r="9" fill="currentColor" />
    <path
      d="M3 12h18"
      fill="none"
      strokeWidth={1.4}
      style={{ stroke: 'var(--surface)' }}
      strokeLinecap="round"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="4"
      ry="9"
      fill="none"
      strokeWidth={1.4}
      style={{ stroke: 'var(--surface)' }}
    />
  </svg>
)

/** Plain link with a small icon; shared by the footer and the project dialog. */
export const IconLink = ({ href, icon, label, showExternalArrow = false }: IconLinkProps) => (
  <a
    href={href}
    {...externalLinkProps(href)}
    className={cn(
      'inline-flex min-h-9 items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-fg hover:underline hover:underline-offset-4',
      showExternalArrow && 'group',
    )}
  >
    {icon === 'website' ? (
      <FilledGlobe className="h-4 w-4 shrink-0" />
    ) : (
      <SocialIcon icon={icon} className="h-4 w-4 shrink-0" />
    )}
    <LocaleText text={label} />
    {showExternalArrow ? (
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
      </svg>
    ) : null}
  </a>
)
