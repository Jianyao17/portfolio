import { fireEvent, render, screen, within } from '@testing-library/react'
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

  it('expands an experience card and keeps it open when a link is clicked', () => {
    renderDesign()

    const card = screen
      .getByRole('heading', { name: 'Magang Pengembang Frontend' })
      .closest('article')

    if (!(card instanceof HTMLElement)) {
      throw new Error('Experience card not found')
    }

    const toggle = within(card).getByRole('button', { name: 'Lihat detail' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(within(card).getByRole('link', { name: 'Lihat demo' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })
})
