type SectionHeadingProps = {
  readonly id: string
  readonly index: string
  readonly title: string
}

export const SectionHeading = ({ id, index, title }: SectionHeadingProps) => (
  <div className="flex items-baseline gap-4 border-b border-border pb-5 sm:gap-6">
    <span aria-hidden="true" className="font-mono text-[11px] tracking-[0.2em] text-muted">
      {index}
    </span>
    <h2 id={id} className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">
      {title}
    </h2>
  </div>
)
