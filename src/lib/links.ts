import type { IconKey } from '@/content/types'

export type ExternalLinkProps = {
  readonly target?: '_blank'
  readonly rel?: 'noreferrer'
}

const HOST_ICONS: readonly (readonly [string, IconKey])[] = [
  ['github.com', 'github'],
  ['linkedin.com', 'linkedin'],
  ['instagram.com', 'instagram'],
  ['youtube.com', 'youtube'],
  ['youtu.be', 'youtube'],
  ['dribbble.com', 'dribbble'],
  ['behance.net', 'behance'],
  ['figma.com', 'website'],
]

/** Best-effort icon for a link: explicit iconKey, then host, then a generic glyph. */
export const linkIcon = (href: string, iconKey?: IconKey): IconKey => {
  if (iconKey !== undefined) {
    return iconKey
  }

  if (href.startsWith('mailto:')) {
    return 'email'
  }

  if (!href.startsWith('http://') && !href.startsWith('https://')) {
    return 'link'
  }

  const url = new URL(href)
  const host = url.hostname.replace(/^www\./, '')
  const match = HOST_ICONS.find(([domain]) => host === domain || host.endsWith(`.${domain}`))

  if (match !== undefined) {
    return match[1]
  }

  // Some projects use a single host with per-brand paths (e.g. /github/repo).
  const path = url.pathname.toLowerCase()
  const pathMatch = HOST_ICONS.find(([domain]) => path.includes(domain.split('.')[0] ?? ''))

  return pathMatch?.[1] ?? 'website'
}

/**
 * Only absolute http(s) links open in a new tab. Internal anchors and
 * `mailto:` links stay in the current tab.
 */
export const externalLinkProps = (href: string): ExternalLinkProps =>
  href.startsWith('http://') || href.startsWith('https://')
    ? { target: '_blank', rel: 'noreferrer' }
    : {}
