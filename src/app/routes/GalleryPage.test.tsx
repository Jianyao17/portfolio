import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { designVariants } from '@/designs/registry'
import { LocaleProvider } from '@/i18n/LocaleProvider'

import { GalleryPage } from './GalleryPage'

const renderGallery = () => {
  render(
    <LocaleProvider>
      <MemoryRouter>
        <GalleryPage />
      </MemoryRouter>
    </LocaleProvider>,
  )
}

describe('GalleryPage', () => {
  it('renders a single level-1 heading', () => {
    renderGallery()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('links to the preview of every registered variant', () => {
    renderGallery()

    for (const variant of designVariants) {
      const link = screen.getByRole('link', { name: new RegExp(variant.name.id) })

      expect(link).toHaveAttribute('href', `/preview/${variant.slug}`)
    }
  })
})
