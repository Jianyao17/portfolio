type SectionHeadingProps = {
  readonly id: string
  readonly index: string
  readonly title: string
}

export const SectionHeading = ({ id, index, title }: SectionHeadingProps) => (
  <div>
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="font-mono text-[0.65rem] tracking-[0.28em] text-accent">
        {index}
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-accent" />
      <h2 id={id} className="text-2xl font-medium tracking-tight text-fg sm:text-3xl">
        {title}
      </h2>
    </div>
    <div
      aria-hidden="true"
      className="mt-5 h-px w-full bg-linear-to-r from-accent via-border to-transparent"
    />
  </div>
)
