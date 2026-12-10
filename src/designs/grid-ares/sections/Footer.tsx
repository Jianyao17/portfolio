import { Container } from '@/components/ui/Container'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { externalLinkProps } from '@/lib/links'
import { SOCIAL_LABEL_KEYS } from '@/lib/socials'

type FooterProps = {
  readonly profile: LocalizedPortfolioContent['profile']
  readonly socials: LocalizedPortfolioContent['profile']['socials']
}

export const Footer = ({ profile, socials }: FooterProps) => {
  const { t } = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-border bg-bg">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-tight text-fg">{profile.name}</p>
          <p className="mt-1 font-mono text-[0.6rem] tracking-[0.24em] text-muted uppercase">
            {profile.role}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                {...externalLinkProps(social.href)}
                className="inline-flex min-h-11 items-center font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase transition-colors duration-150 hover:text-accent"
              >
                {social.label ?? t(SOCIAL_LABEL_KEYS[social.iconKey])}
              </a>
            </li>
          ))}
        </ul>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-5 font-mono text-[0.55rem] tracking-[0.2em] text-muted uppercase">
          <span>
            © {year} {profile.name}
          </span>
          <span>{t('baseline.footerNote')}</span>
        </Container>
      </div>
    </footer>
  )
}
