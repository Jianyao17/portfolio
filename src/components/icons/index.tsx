import type { ReactNode } from 'react'
import type { IconKey, SkillIconKey } from '@/content/types'

import phpIcon from '@/assets/icon/php.svg'
import laravelIcon from '@/assets/icon/laravel.svg'
import javascriptIcon from '@/assets/icon/javascript.svg'
import typescriptIcon from '@/assets/icon/typescript.svg'
import reactIcon from '@/assets/icon/react.svg'
import vueIcon from '@/assets/icon/vue.svg'
import nodejsIcon from '@/assets/icon/nodejs.svg'
import pythonIcon from '@/assets/icon/python.svg'
import dotnetIcon from '@/assets/icon/dotnet.svg'
import postgresqlIcon from '@/assets/icon/postgresql.svg'
import mysqlIcon from '@/assets/icon/mysql.svg'
import redisIcon from '@/assets/icon/redis.svg'
import tailwindCssIcon from '@/assets/icon/tailwind-css.svg'
import dockerIcon from '@/assets/icon/docker.svg'
import githubActionsIcon from '@/assets/icon/github-actions.svg'
import bashIcon from '@/assets/icon/bash.svg'
import gitIcon from '@/assets/icon/git.svg'
import postmanIcon from '@/assets/icon/postman.svg'
import pytestIcon from '@/assets/icon/pytest.svg'
import phpunitIcon from '@/assets/icon/phpunit.svg'
import awsIcon from '@/assets/icon/aws.svg'
import serverIcon from '@/assets/icon/server.svg'
import layersIcon from '@/assets/icon/layers.svg'
import pipelineIcon from '@/assets/icon/pipeline.svg'
import chipIcon from '@/assets/icon/chip.svg'
import openaiIcon from '@/assets/icon/openai.svg'
import antigravityIcon from '@/assets/icon/antigravity.svg'
import claudeIcon from '@/assets/icon/claude.svg'
import opencodeIcon from '@/assets/icon/opencode.svg'

import { cn } from '@/lib/cn'

type SkillIconProps = {
  readonly icon: SkillIconKey
  readonly className?: string
}

/**
 * Skill icons are self-contained SVG assets in `src/assets/icon`, each carrying
 * its own brand colour. The style is a build-time switch set in `vite.config.ts`
 * (`ICON_STYLE`): `colorful` renders the asset as-is, `mono` uses it as an alpha
 * mask painted with `currentColor` so the icon follows the theme ink.
 *
 * Brand marks come from Simple Icons (CC0) and thesvg; the generic glyphs
 * (server, layers, pipeline, chip) are authored here. `data-skill` is an
 * identification hook only.
 */
const SKILL_ICONS: Record<SkillIconKey, string> = {
  php: phpIcon,
  laravel: laravelIcon,
  javascript: javascriptIcon,
  typescript: typescriptIcon,
  react: reactIcon,
  vue: vueIcon,
  nodejs: nodejsIcon,
  python: pythonIcon,
  dotnet: dotnetIcon,
  postgresql: postgresqlIcon,
  mysql: mysqlIcon,
  redis: redisIcon,
  'tailwind-css': tailwindCssIcon,
  docker: dockerIcon,
  'github-actions': githubActionsIcon,
  bash: bashIcon,
  git: gitIcon,
  postman: postmanIcon,
  pytest: pytestIcon,
  phpunit: phpunitIcon,
  aws: awsIcon,
  server: serverIcon,
  layers: layersIcon,
  pipeline: pipelineIcon,
  chip: chipIcon,
  openai: openaiIcon,
  antigravity: antigravityIcon,
  claude: claudeIcon,
  opencode: opencodeIcon,
}

export const SkillIcon = ({ icon, className }: SkillIconProps) => {
  const src = SKILL_ICONS[icon]

  if (__ICON_STYLE__ === 'mono') {
    return (
      <span
        aria-hidden="true"
        data-skill={icon}
        className={cn('inline-block shrink-0 bg-current', className)}
        style={{
          maskImage: `url("${src}")`,
          WebkitMaskImage: `url("${src}")`,
          maskSize: '100% 100%',
          WebkitMaskSize: '100% 100%',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
        }}
      />
    )
  }

  return <img src={src} alt="" draggable={false} data-skill={icon} className={className} />
}

// Social icons

type SocialIconProps = {
  readonly icon: IconKey
  readonly className?: string
}

const SOCIAL_ICONS: Record<IconKey, ReactNode> = {
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M7.5 10.5V17" />
      <circle cx="7.5" cy="7" r="1" fill="currentColor" stroke="none" />
      <path d="M11.5 17v-4.5a2.5 2.5 0 0 1 5 0V17" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.88 1.52 2.32 1.08 2.88.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.83-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
    />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  x: (
    <>
      <path d="M5 5 19 19" />
      <path d="M19 5 5 19" />
    </>
  ),
  dribbble: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M4.5 8.5c5 1.4 10.5.4 14.5-2.6" />
      <path d="M5.5 18.5c2-6 6.5-9.5 12-9.5" />
    </>
  ),
  behance: (
    <text
      x="12"
      y="16.5"
      textAnchor="middle"
      fontSize="8"
      fontWeight="700"
      fill="currentColor"
      stroke="none"
    >
      Be
    </text>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5Z" fill="currentColor" stroke="none" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7.5 8 5.5 8-5.5" />
    </>
  ),
  website: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c3.2 3.2 3.2 14.8 0 18" />
      <path d="M12 3c-3.2 3.2-3.2 14.8 0 18" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />
    </>
  ),
}

export const SocialIcon = ({ icon, className }: SocialIconProps) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {SOCIAL_ICONS[icon]}
  </svg>
)
