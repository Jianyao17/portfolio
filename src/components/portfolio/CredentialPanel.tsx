import { cn } from '@/lib/cn'
import { formatPeriod } from '@/lib/format'
import { externalLinkProps } from '@/lib/links'

import { LocaleText } from '@/components/ui/LocaleText'
import { ImagePreview } from '@/components/ui/ImagePreview'
import type { Credential, ImageAsset } from '@/content/types'
import type { Resolved } from '@/i18n/localize'
import { useLocale } from '@/i18n/locales'

type CredentialPanelProps = {
  readonly credential: Resolved<Credential>
  readonly media?: readonly Resolved<ImageAsset>[]
}

/**
 * Certificate block: the first image is the cover, the rest are thumbnails, and
 * the certificate properties plus the verify action sit on the right.
 */
export const CredentialPanel = ({ credential, media = [] }: CredentialPanelProps) => {
  const { t, locale } = useLocale()
  const [cover, ...extraMedia] = media

  const formatDate = (value: string) =>
    formatPeriod({ start: value, end: value }, locale, t('experience.present'), { long: true })

  return (
    <div
      className={cn(
        'grid gap-4 sm:items-start sm:gap-5',
        cover && 'sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]',
      )}
    >
      {cover ? (
        <div className="flex min-w-0 flex-col gap-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-base border border-border bg-bg">
            <ImagePreview
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              triggerClassName="absolute inset-0"
              className="h-full w-full object-contain"
            />
          </div>

          {extraMedia.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {extraMedia.map((item) => (
                <li key={item.src}>
                  <ImagePreview
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-14 w-auto rounded-base border border-border bg-bg object-contain"
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col justify-between gap-4 sm:border-l sm:border-border sm:pl-5">
        <div>
          <p className="sw-text-gold-ink text-[0.7rem] font-medium tracking-[0.2em] uppercase">
            <LocaleText text={t('education.credential')} />
          </p>

          <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
            {credential.id ? (
              <>
                <dt className="text-muted">
                  <LocaleText text={t('education.credentialId')} />
                </dt>
                <dd className="sw-text-gold-ink font-medium">{credential.id}</dd>
              </>
            ) : null}

            {credential.issuedAt ? (
              <>
                <dt className="text-muted">
                  <LocaleText text={t('education.issuedAt')} />
                </dt>
                <dd>{formatDate(credential.issuedAt)}</dd>
              </>
            ) : null}

            {credential.expiresAt ? (
              <>
                <dt className="text-muted">
                  <LocaleText text={t('education.expiresAt')} />
                </dt>
                <dd>{formatDate(credential.expiresAt)}</dd>
              </>
            ) : null}
          </dl>
        </div>

        {credential.url ? (
          <a
            href={credential.url}
            {...externalLinkProps(credential.url)}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-accent transition-colors duration-200 hover:border-accent hover:bg-accent/10"
          >
            <LocaleText text={t('education.verify')} />
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M4 12 12 4" />
              <path d="M12 10V4H6" />
            </svg>
          </a>
        ) : null}
      </div>
    </div>
  )
}
