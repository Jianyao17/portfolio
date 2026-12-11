import { cn } from '@/lib/cn'
import type { LocalizedPortfolioContent } from '@/i18n/localize'

type OrganizationMarkProps = {
  readonly organization: LocalizedPortfolioContent['experiences'][number]['organization']
}

/** Small round organization mark: its logo when available, otherwise an initial. */
export const OrganizationMark = ({ organization }: OrganizationMarkProps) => (
  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-logo">
    {organization.logo ? (
      <img
        src={organization.logo.src}
        alt=""
        width={organization.logo.width}
        height={organization.logo.height}
        loading="lazy"
        className={cn(
          'h-full w-full',
          organization.logo.fit === 'contain' ? 'object-contain p-0.5' : 'object-cover',
        )}
      />
    ) : (
      <span aria-hidden="true" className="font-serif text-[0.7rem] font-semibold text-muted">
        {organization.name.charAt(0)}
      </span>
    )}
  </span>
)
