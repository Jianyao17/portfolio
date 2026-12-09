import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'

type PageFallbackProps = {
  readonly message?: string
  readonly className?: string
}

export const PageFallback = ({ message, className }: PageFallbackProps) => {
  const { t } = useLocale()

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex items-center justify-center p-8', className)}
    >
      <p className="text-sm text-muted">{message ?? t('app.loading')}</p>
    </div>
  )
}
