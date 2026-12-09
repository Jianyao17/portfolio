import { Container } from '@/components/ui/Container'
import type { Profile, SocialLink } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'

type FooterProps = {
  readonly profile: Profile
  readonly socials: readonly SocialLink[]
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
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  )
}
