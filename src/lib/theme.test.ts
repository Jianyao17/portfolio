import { describe, expect, it } from 'vitest'

import { readQueryTheme } from './theme'

describe('readQueryTheme', () => {
  it('reads a valid theme from the query string', () => {
    expect(readQueryTheme('?theme=dark')).toBe('dark')
    expect(readQueryTheme('?theme=light')).toBe('light')
  })

  it('ignores missing, empty, and unsupported values', () => {
    expect(readQueryTheme('')).toBeNull()
    expect(readQueryTheme('?theme=')).toBeNull()
    expect(readQueryTheme('?theme=blue')).toBeNull()
    expect(readQueryTheme('?lang=en')).toBeNull()
  })
})
