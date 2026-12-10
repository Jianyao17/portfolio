import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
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

  it('links the navbar shortcuts to the page sections', () => {
    renderDesign()

    const nav = screen.getByRole('navigation', { name: 'Navigasi utama' })

    expect(within(nav).getByRole('link', { name: 'Pengalaman' })).toHaveAttribute(
      'href',
      '#experience',
    )
    expect(within(nav).getByRole('link', { name: 'Karya unggulan' })).toHaveAttribute(
      'href',
      '#projects',
    )
    expect(within(nav).getByRole('link', { name: 'Edukasi' })).toHaveAttribute('href', '#education')
  })

  it('switches the language from the navbar control', () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'Gunakan bahasa Inggris' }))

    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument()
  })

  it('opens a project dialog, steps through its media, and closes with escape', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'Lihat detail: Kasirin' }))

    const dialog = screen.getByRole('dialog', { name: 'Kasirin' })
    expect(within(dialog).getByRole('button', { name: 'Tutup' })).toHaveFocus()
    expect(
      within(dialog).getByRole('img', { name: 'Halaman transaksi Kasirin' }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByRole('img', { name: 'Halaman laporan stok Kasirin' }),
    ).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Gambar berikutnya' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('closes the image preview before the project dialog on escape', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'Lihat detail: Kasirin' }))
    fireEvent.click(screen.getByRole('button', { name: 'Halaman transaksi Kasirin' }))

    expect(screen.getByRole('dialog', { name: 'Pratinjau gambar' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Pratinjau gambar' })).not.toBeInTheDocument(),
    )
    expect(screen.getByRole('dialog', { name: 'Kasirin' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(document.body.style.overflow).toBe('')
  })

  it('zooms a project image into a full-page preview', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'Lihat detail: Kasirin' }))
    fireEvent.click(screen.getByRole('button', { name: 'Halaman transaksi Kasirin' }))

    const preview = screen.getByRole('dialog', { name: 'Pratinjau gambar' })
    fireEvent.click(within(preview).getByRole('button', { name: 'Tutup' }))

    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Pratinjau gambar' })).not.toBeInTheDocument(),
    )
  })

  it('toggles the theme from the navbar control', () => {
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

  it('expands an experience card', () => {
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
  })
})
