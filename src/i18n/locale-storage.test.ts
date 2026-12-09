import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { LOCALE_STORAGE_KEY, readQueryLocale, resolveInitialLocale } from './locale-storage'

describe('locale resolution', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    window.history.replaceState(null, '', '/')
  })

  it('reads a supported locale from the query string', () => {
    expect(readQueryLocale('?lang=en')).toBe('en')
  })

  it('ignores unsupported locale values', () => {
    expect(readQueryLocale('?lang=fr')).toBeNull()
  })

  it('prefers the query string over persisted storage', () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'id')
    window.history.replaceState(null, '', '/?lang=en')

    expect(resolveInitialLocale()).toBe('en')
  })

  it('falls back to the persisted locale, then the default', () => {
    window.history.replaceState(null, '', '/')
    expect(resolveInitialLocale()).toBe('id')

    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'en')
    expect(resolveInitialLocale()).toBe('en')
  })
})
