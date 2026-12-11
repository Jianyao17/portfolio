import { motion } from 'motion/react'

import { cn } from '@/lib/cn'
import { useLocaleRipple } from '@/lib/locale-ripple'

type LocaleTextProps = {
  readonly text: string
  readonly className?: string
}

/** Text that fades and rises when the locale changes (ripples from the language control). */
export const LocaleText = ({ text, className }: LocaleTextProps) => {
  const { locale, controls, elementRef } = useLocaleRipple()

  return (
    <motion.span
      ref={elementRef}
      lang={locale}
      animate={controls}
      className={cn('inline-block', className)}
    >
      {text}
    </motion.span>
  )
}
