import profileImage from '@/assets/img/profile.png'

import { Container } from '@/components/ui/Container'
import { LocaleText } from '@/components/ui/LocaleText'
import { SocialLinks } from '@/components/ui/SocialLinks'

import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/locales'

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
        <div className="mt-10 flex flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex grow items-center gap-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border">
              <img
                src={profileImage}
                alt=""
                width={1080}
                height={1080}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex grow flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <p className="font-serif text-lg font-semibold whitespace-nowrap text-fg">
                {profile.name}
              </p>
              <span aria-hidden="true" className="text-sm text-muted">
                ·
              </span>
              <p className="text-sm text-muted">
                <LocaleText text={profile.role} />
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-x-6 sm:gap-y-1">
            <SocialLinks
              socials={socials}
              variant="text"
              className="flex flex-wrap items-center gap-x-6 gap-y-1"
            />
            <p className="text-xs text-muted">
              © {year} · <LocaleText text={t('footer.note')} />
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
