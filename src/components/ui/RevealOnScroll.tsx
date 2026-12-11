import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

type RevealOnScrollProps = {
  readonly children: ReactNode
}

/** Fades a section in the first time it scrolls into view. */
export const RevealOnScroll = ({ children }: RevealOnScrollProps) => {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
