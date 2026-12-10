import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { LocaleProvider } from '@/i18n/LocaleProvider'

import { StarlitWitchDesign } from './index'

const renderDesign = () =>
  render(
    <LocaleProvider>
      <StarlitWitchDesign />
    </LocaleProvider>,
  )

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('StarlitWitchDesign', () => {
  it('renders a single h1 and the four section headings', () => {
    renderDesign()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2, name: 'Spesialisasi' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Pengalaman' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Karya unggulan' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Edukasi' })).toBeInTheDocument()
  })

  it('toggles the theme from the hero control', () => {
    renderDesign()

    const toggle = screen.getByRole('button', { name: 'Ganti tema' })

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(toggle).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
  })
})
