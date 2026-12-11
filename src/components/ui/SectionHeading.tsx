import { LocaleText } from '@/components/ui/LocaleText'

type SectionHeadingProps = {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly description?: string
}

export const SectionHeading = ({ id, index, title, description }: SectionHeadingProps) => (
  <header className="flex flex-col gap-3">
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="sw-text-gold-ink text-xs font-medium tracking-[0.3em] uppercase"
      >
        {index}
      </span>
      <span aria-hidden="true" className="sw-rule h-px w-10 opacity-70" />
    </div>
    <div>
      <h2 id={id} className="font-serif text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
        <LocaleText text={title} />
      </h2>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          <LocaleText text={description} />
        </p>
      ) : null}
    </div>
  </header>
)
