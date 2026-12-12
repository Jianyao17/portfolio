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
        <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="flex min-w-0 grow items-center gap-3.5 sm:gap-4">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-border sm:h-16 sm:w-16">
              <img
                src={profileImage}
                alt=""
                width={1080}
                height={1080}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex min-w-0 grow flex-col gap-0.5">
              <p className="font-serif text-base leading-snug font-semibold whitespace-nowrap text-fg sm:text-lg">
                {profile.name}
              </p>
              <p className="text-sm leading-snug text-muted">
                <LocaleText text={profile.role} />
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end sm:text-right">
            <SocialLinks
              socials={socials}
              variant="text"
              className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:justify-end sm:gap-x-6"
            />
            <p className="-mt-1 text-xs leading-snug text-muted">
              © {year} · <LocaleText text={t('footer.note')} />
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
