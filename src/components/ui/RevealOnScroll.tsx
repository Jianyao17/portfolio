import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const

const LIST_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: REVEAL_EASE },
  },
}

type RevealOnScrollProps = {
  readonly children: ReactNode
  readonly delay?: number
}

/** Fades a block in the first time it scrolls into view. */
export const RevealOnScroll = ({ children, delay = 0 }: RevealOnScrollProps) => {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.48,
        delay: reduceMotion ? 0 : delay,
        ease: REVEAL_EASE,
      }}
    >
      {children}
    </motion.div>
  )
}

type RevealStaggerListProps = {
  readonly as?: 'ul' | 'ol'
  readonly className?: string
  readonly children: ReactNode
}

/** Staggers direct `RevealStaggerItem` children when the list enters view. */
export const RevealStaggerList = ({ as = 'ul', className, children }: RevealStaggerListProps) => {
  const reduceMotion = useReducedMotion()
  const List = as === 'ol' ? motion.ol : motion.ul

  return (
    <List
      className={className}
      variants={LIST_VARIANTS}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </List>
  )
}

type RevealStaggerItemProps = {
  readonly className?: string
  readonly children: ReactNode
}

/** List item animated by its parent `RevealStaggerList`. */
export const RevealStaggerItem = ({ className, children }: RevealStaggerItemProps) => {
  const reduceMotion = useReducedMotion()

  return (
    <motion.li className={className} variants={reduceMotion ? undefined : ITEM_VARIANTS}>
      {children}
    </motion.li>
  )
}
