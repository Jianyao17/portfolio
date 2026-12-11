import { useLocale } from '@/i18n/locales'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { SOCIAL_LABEL_KEYS } from '@/lib/links'
import { externalLinkProps } from '@/lib/links'

import { SocialIcon } from '@/components/icons'
import { IconLink } from '@/components/ui/IconLink'

type SocialLinksProps = {
  readonly socials: LocalizedPortfolioContent['profile']['socials']
  readonly variant: 'icon' | 'text'
  readonly className?: string
  readonly ariaLabel?: string
}

export const SocialLinks = ({ socials, variant, className, ariaLabel }: SocialLinksProps) => {
  const { t } = useLocale()

  return (
    <ul aria-label={ariaLabel} className={className}>
      {socials.map((social) => {
        const label = social.label ?? t(SOCIAL_LABEL_KEYS[social.iconKey])

        return (
          <li key={social.id}>
            {variant === 'text' ? (
              <IconLink href={social.href} icon={social.iconKey} label={label} />
            ) : (
              <a
                href={social.href}
                {...externalLinkProps(social.href)}
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/60 text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <SocialIcon icon={social.iconKey} className="h-5 w-5" />
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}
