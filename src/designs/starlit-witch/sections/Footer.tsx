import portrait from '@/assets/starlit-witch/portrait.jpg'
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
    <footer className="relative mt-auto">
      <Container className="pb-12">
        <div aria-hidden="true" className="sw-rule h-px w-full opacity-50" />
        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-20 w-16 shrink-0 overflow-hidden rounded-base border border-border">
              <img
                src={portrait}
                alt=""
                width={460}
                height={650}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-lg font-semibold text-fg">{profile.name}</p>
              <p className="mt-1 text-sm text-muted">{profile.role}</p>
            </div>
          </div>

          <div className="sm:text-right">
            <ul className="flex flex-wrap gap-x-5 sm:justify-end">
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    {...externalLinkProps(social.href)}
                    className="inline-flex min-h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-fg hover:underline hover:underline-offset-4"
                  >
                    {social.label ?? t(SOCIAL_LABEL_KEYS[social.iconKey])}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted">
              © {year} · {t('baseline.footerNote')}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
