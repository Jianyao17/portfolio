import { describe, expect, it } from 'vitest'

import { normalizeBasename } from './router'

describe('normalizeBasename', () => {
  it('keeps the domain root as /', () => {
    expect(normalizeBasename('/')).toBe('/')
  })

  it('strips the trailing slash for sub-path deployments', () => {
    expect(normalizeBasename('/repo/')).toBe('/repo')
  })

  it('tolerates missing leading or trailing slashes', () => {
    expect(normalizeBasename('repo')).toBe('/repo')
    expect(normalizeBasename('repo/')).toBe('/repo')
  })
})
