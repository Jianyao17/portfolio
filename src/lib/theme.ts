import { useLayoutEffect, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

/** App-wide light/dark theme; every design shares the same value. */
export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio.theme'
const listeners = new Set<() => void>()

export const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark'

/** Reads `?theme=` from a query string; the highest-priority source. */
export const readQueryTheme = (search: string): Theme | null => {
  const value = new URLSearchParams(search).get('theme')
  return isTheme(value) ? value : null
}

const readStoredTheme = (): Theme | null => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isTheme(stored) ? stored : null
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

// Query param first, then the stored choice, then the OS preference, then light.
let theme: Theme = readQueryTheme(window.location.search) ?? readStoredTheme() ?? readSystemTheme()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getTheme = () => theme

/** Keeps `?theme=` in the address bar in step with the toggle, when it is already used. */
const syncQueryTheme = (next: Theme): void => {
  try {
    const url = new URL(window.location.href)

    if (!url.searchParams.has('theme')) {
      return
    }

    url.searchParams.set('theme', next)
    window.history.replaceState(window.history.state, '', url)
  } catch {
    // URL/history access can be restricted; the in-memory theme still works.
  }
}

/** Switches the theme and remembers the choice. Every mounted toggle updates. */
export const toggleTheme = (): void => {
  theme = theme === 'dark' ? 'light' : 'dark'

  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode); the in-memory theme still works.
  }

  syncQueryTheme(theme)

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
