let lockCount = 0
let initialOverflow = ''

/**
 * Locks page scrolling and returns the matching release. Nested locks (a
 * dialog with an image preview on top) are safe: only the outermost release
 * restores the original overflow.
 */
export const lockBodyScroll = (): (() => void) => {
  if (lockCount === 0) {
    initialOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }

  lockCount += 1

  return () => {
    lockCount = Math.max(lockCount - 1, 0)

    if (lockCount === 0) {
      document.body.style.overflow = initialOverflow
    }
  }
}
