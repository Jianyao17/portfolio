import { useLayoutEffect, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

/** App-wide light/dark theme; every design shares the same value. */
export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio.theme'
const listeners = new Set<() => void>()

const readStoredTheme = (): Theme | null => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

const readSystemTheme = (): Theme => {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

// Stored choice first, then the OS preference, then light.
let theme: Theme = readStoredTheme() ?? readSystemTheme()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getTheme = () => theme

/** Switches the theme and remembers the choice. Every mounted toggle updates. */
export const toggleTheme = (): void => {
  theme = theme === 'dark' ? 'light' : 'dark'

  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode); the in-memory theme still works.
  }

  listeners.forEach((listener) => listener())
}

const prefersReducedMotion = (): boolean => {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

const TRANSITION_DURATION_MS = 480
const TRANSITION_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * Switches the theme with a radial eclipse reveal originating from `origin`
 * (or the viewport centre). Falls back to an instant switch when View
 * Transitions are unavailable or reduced motion is requested.
 */
export const toggleThemeWithTransition = (origin?: Element | null): void => {
  if (
    typeof document === 'undefined' ||
    typeof document.startViewTransition !== 'function' ||
    prefersReducedMotion()
  ) {
    toggleTheme()
    return
  }

  const rect = origin?.getBoundingClientRect()
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  try {
    const transition = document.startViewTransition(() => {
      flushSync(() => {
        toggleTheme()
      })
    })

    void transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
          },
          {
            duration: TRANSITION_DURATION_MS,
            easing: TRANSITION_EASING,
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        // Transition can be skipped if the page loses visibility or another toggle starts.
      })
  } catch {
    toggleTheme()
  }
}

export const useTheme = () => {
  const current = useSyncExternalStore(subscribe, getTheme)

  // The attribute on <html> is what the token blocks switch on.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = current
  }, [current])

  return { theme: current, isDark: current === 'dark', toggleTheme }
}
