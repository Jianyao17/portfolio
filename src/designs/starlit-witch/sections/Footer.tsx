import portrait from '@/assets/starlit-witch/portrait.jpg'
import { Container } from '@/components/ui/Container'
import { LocaleText } from '@/designs/starlit-witch/components/LocaleText'
import { SocialLinks } from '@/designs/starlit-witch/components/SocialLinks'
import type { LocalizedPortfolioContent } from '@/i18n/localize'
import { useLocale } from '@/i18n/useLocale'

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
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border">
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
              <p className="mt-1 text-sm text-muted">
                <LocaleText text={profile.role} />
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <SocialLinks
              socials={socials}
              variant="text"
              className="flex flex-wrap gap-x-6 gap-y-1"
            />
            <p className="text-xs text-muted">
              © {year} · <LocaleText text={t('baseline.footerNote')} />
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
