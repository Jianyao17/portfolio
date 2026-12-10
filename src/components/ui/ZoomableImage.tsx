import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { useLocale } from '@/i18n/useLocale'
import { cn } from '@/lib/cn'
import { lockBodyScroll } from '@/lib/scroll-lock'

type ZoomableImageProps = {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
  readonly className?: string
  readonly triggerClassName?: string
  readonly loading?: 'eager' | 'lazy'
}

type LightboxProps = {
  readonly src: string
  readonly alt: string
  readonly onClose: () => void
}

const MOTION_DURATION = 0.2

const Lightbox = ({ src, alt, onClose }: LightboxProps) => {
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const duration = reduceMotion ? 0 : MOTION_DURATION

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return
      }

      // Capture phase + stopPropagation: Escape closes the preview first and
      // leaves an open project dialog untouched.
      event.stopPropagation()
      onClose()
    }
    const releaseScroll = lockBodyScroll()

    document.addEventListener('keydown', handleKeyDown, true)
    closeRef.current?.focus()

    return () => {
      releaseScroll()
      document.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [onClose])

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t('ui.imagePreview')}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration, ease: 'easeOut' }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/95 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t('ui.close')}
        className="absolute top-4 right-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted shadow-lg transition-colors duration-200 hover:border-accent hover:text-accent"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          focusable="false"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          className="h-4 w-4"
        >
          <path d="m4 4 8 8M12 4l-8 8" />
        </svg>
      </button>

      <motion.img
        src={src}
        alt={alt}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
        transition={{ duration, ease: 'easeOut' }}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[85dvh] max-w-full rounded-base border border-border object-contain shadow-2xl"
      />
    </motion.div>,
    document.body,
  )
}

/** Thumbnail that opens the full image (or GIF) in a lightbox on click. */
export const ZoomableImage = ({
  src,
  alt,
  width,
  height,
  className,
  triggerClassName,
  loading = 'lazy',
}: ZoomableImageProps) => {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={cn('relative z-10 block cursor-pointer', triggerClassName)}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          className={className}
        />
      </button>

      <AnimatePresence>
        {open ? <Lightbox src={src} alt={alt} onClose={close} /> : null}
      </AnimatePresence>
    </>
  )
}
