import { Container } from '@/components/ui/Container'
import type { IconKey } from '@/content/types'
import type { UiStringKey } from '@/i18n/dictionaries'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { externalLinkProps } from '@/lib/links'

const SOCIAL_LABEL_KEYS: Record<IconKey, UiStringKey> = {
  linkedin: 'social.linkedin',
  github: 'social.github',
  instagram: 'social.instagram',
  x: 'social.x',
  dribbble: 'social.dribbble',
  behance: 'social.behance',
  youtube: 'social.youtube',
  email: 'social.email',
  website: 'social.website',
  link: 'social.link',
}

type FooterProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly socials: LocalizedPortfolioContent['profile']['socials']
}

export const Footer = ({ profile, socials }: FooterProps) => {
  const { t } = useLocale()

  return (
    <footer className="mt-auto border-t border-border py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-fg">{profile.name}</p>
          <p className="mt-1 text-xs text-muted">{t('baseline.footerNote')}</p>
        </div>
        <ul className="flex flex-wrap gap-4">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                {...externalLinkProps(social.href)}
                className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
              >
                {social.label ?? t(SOCIAL_LABEL_KEYS[social.iconKey])}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  )
}
