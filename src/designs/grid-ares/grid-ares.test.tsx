import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LocaleProvider } from '@/i18n/LocaleProvider'

import { GridAresDesign } from './index'

const renderVariant = () =>
  render(
    <LocaleProvider>
      <GridAresDesign />
    </LocaleProvider>,
  )

describe('GridAresDesign structure', () => {
  it('renders a single level-1 heading', () => {
    renderVariant()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('renders the four portfolio section headings', () => {
    renderVariant()

    for (const name of ['Spesialisasi', 'Pengalaman', 'Karya unggulan', 'Edukasi']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
  })
})
