export type ExternalLinkProps = {
  readonly target?: '_blank'
  readonly rel?: 'noreferrer'
}

/**
 * Only absolute http(s) links open in a new tab. Internal anchors and
 * `mailto:` links stay in the current tab.
 */
export const externalLinkProps = (href: string): ExternalLinkProps =>
  href.startsWith('http://') || href.startsWith('https://')
    ? { target: '_blank', rel: 'noreferrer' }
    : {}
