import { useLayoutEffect, useSyncExternalStore } from 'react'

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

export const useTheme = () => {
  const current = useSyncExternalStore(subscribe, getTheme)

  // The attribute on <html> is what the token blocks switch on.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = current
  }, [current])

  return { theme: current, isDark: current === 'dark', toggleTheme }
}
