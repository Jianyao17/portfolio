import type { ReactNode } from 'react'

import type { SkillIconKey } from '@/content/types'

type SkillIconProps = {
  readonly icon: SkillIconKey
  readonly className?: string
}

const SKILL_ICONS: Record<SkillIconKey, ReactNode> = {
  react: (
    <>
      <ellipse cx="8" cy="8" rx="6.5" ry="2.6" />
      <ellipse cx="8" cy="8" rx="6.5" ry="2.6" transform="rotate(60 8 8)" />
      <ellipse cx="8" cy="8" rx="6.5" ry="2.6" transform="rotate(120 8 8)" />
      <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  typescript: (
    <>
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="2.5" />
      <text
        x="8"
        y="10.9"
        textAnchor="middle"
        fontSize="5.6"
        fontWeight="600"
        fill="currentColor"
        stroke="none"
      >
        TS
      </text>
    </>
  ),
  'tailwind-css': (
    <>
      <path d="M1.5 6.5c1.6-2.6 3.7-2.6 5.3 0s3.7 2.6 5.3 0" />
      <path d="M1.5 10.5c1.6-2.6 3.7-2.6 5.3 0s3.7 2.6 5.3 0" />
    </>
  ),
  nextjs: (
    <>
      <circle cx="8" cy="8" r="6.5" />
      <text
        x="8"
        y="11"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="600"
        fill="currentColor"
        stroke="none"
      >
        N
      </text>
    </>
  ),
  nodejs: <path d="M8 1.4 13.7 4.7v6.6L8 14.6 2.3 11.3V4.7Z" />,
  postgresql: (
    <>
      <ellipse cx="8" cy="4" rx="5.25" ry="1.9" />
      <path d="M2.75 4v8c0 1.05 2.35 1.9 5.25 1.9s5.25-.85 5.25-1.9V4" />
      <path d="M2.75 8c0 1.05 2.35 1.9 5.25 1.9s5.25-.85 5.25-1.9" />
    </>
  ),
  figma: (
    <>
      <circle cx="8" cy="3.2" r="1.7" />
      <circle cx="8" cy="8" r="1.7" />
      <circle cx="8" cy="12.8" r="1.7" />
    </>
  ),
  git: (
    <>
      <circle cx="4.5" cy="3.5" r="1.6" />
      <circle cx="4.5" cy="12.5" r="1.6" />
      <circle cx="11.5" cy="6.5" r="1.6" />
      <path d="M4.5 5.1v5.8" />
      <path d="M11.5 8.1c0 2.6-2.7 2.8-5.4 2.9" />
    </>
  ),
  vitest: <path d="M9 1.5 3.5 9h4L7 14.5 12.5 7h-4Z" />,
  code: (
    <>
      <path d="M5.5 5 2 8l3.5 3" />
      <path d="M10.5 5 14 8l-3.5 3" />
      <path d="M9 3.5 7 12.5" />
    </>
  ),
  layers: (
    <>
      <path d="M8 2 14 5.5 8 9 2 5.5Z" />
      <path d="M2 8.5 8 12l6-3.5" />
      <path d="M2 11 8 14.5 14 11" />
    </>
  ),
}

export const SkillIcon = ({ icon, className }: SkillIconProps) => (
  <svg
    viewBox="0 0 16 16"
    aria-hidden="true"
    focusable="false"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {SKILL_ICONS[icon]}
  </svg>
)
