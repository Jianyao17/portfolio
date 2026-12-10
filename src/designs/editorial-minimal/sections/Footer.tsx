import { Container } from '@/components/ui/Container'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'
import { formatPlace } from '@/lib/format-place'
import { externalLinkProps } from '@/lib/links'
import { SOCIAL_LABEL_KEYS } from '@/lib/socials'

type FooterProps = {
  readonly profile: LocalizedPortfolioContent['profile']
}

export const Footer = ({ profile }: FooterProps) => {
  const { t } = useLocale()

  return (
    <footer className="mt-auto border-t border-border">
      <Container className="flex max-w-6xl flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-fg">{profile.name}</p>
          <p className="mt-1 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            {profile.role} · {formatPlace(profile.location)}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {profile.socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                {...externalLinkProps(social.href)}
                className="inline-flex min-h-11 items-center text-sm text-muted underline decoration-transparent underline-offset-4 transition-colors duration-200 ease-out hover:text-fg hover:decoration-accent"
              >
                {social.label ?? t(SOCIAL_LABEL_KEYS[social.iconKey])}
              </a>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
          © {new Date().getFullYear()}
        </p>
      </Container>
    </footer>
  )
}
