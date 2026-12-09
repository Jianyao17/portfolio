import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

type ContainerProps = {
  readonly children: ReactNode
  readonly className?: string
}

export const Container = ({ children, className }: ContainerProps) => (
  <div className={cn('mx-auto w-full max-w-5xl px-5 sm:px-8', className)}>{children}</div>
)
