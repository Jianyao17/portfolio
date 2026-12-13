import { motion, useReducedMotion } from 'motion/react'

import { LocaleText } from '@/components/ui/LocaleText'

type SectionHeadingProps = {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly description?: string
}

export const SectionHeading = ({ id, index, title, description }: SectionHeadingProps) => {
  const reduceMotion = useReducedMotion()

  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="sw-text-gold-ink text-xs font-medium tracking-[0.3em] uppercase"
        >
          {index}
        </span>
        <motion.span
          aria-hidden="true"
          className="sw-rule h-px w-10 origin-left opacity-70"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <div>
        <h2
          id={id}
          className="font-serif text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
        >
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
}
