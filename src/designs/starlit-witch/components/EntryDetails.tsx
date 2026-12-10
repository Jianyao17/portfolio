import type { ReactNode } from 'react'

import { ExpandableDetails } from '@/designs/starlit-witch/components/ExpandableDetails'
import { LocaleText } from '@/designs/starlit-witch/components/LocaleText'
import { ZoomableImage } from '@/designs/starlit-witch/components/ZoomableImage'
import type { LocalizedPortfolioContent } from '@/i18n/localize'

type EntryDetailsProps = {
  readonly summary: string
  readonly highlights?: readonly string[]
  readonly media?: LocalizedPortfolioContent['experiences'][number]['media']
  /** Extra rows rendered between the highlights and the media (e.g. a credential). */
  readonly children?: ReactNode
}

/** Shared experience/education disclosure: summary, highlights, extra rows, media. */
export const EntryDetails = ({ summary, highlights, media, children }: EntryDetailsProps) => (
  <ExpandableDetails summary={summary}>
    {highlights && highlights.length > 0 ? (
      <ul className="list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">
        {/* Highlight strings change with the locale, so the index is the only
            stable key; keying on the text itself would remount the row. */}
        {highlights.map((highlight, index) => (
          <li key={index}>
            <LocaleText text={highlight} />
          </li>
        ))}
      </ul>
    ) : null}

    {children}

    {media && media.length > 0 ? (
      <ul className="flex flex-wrap gap-3">
        {media.map((item) => (
          <li key={item.src}>
            <ZoomableImage
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className="h-24 w-auto rounded-base border border-border object-cover"
            />
          </li>
        ))}
      </ul>
    ) : null}
  </ExpandableDetails>
)
