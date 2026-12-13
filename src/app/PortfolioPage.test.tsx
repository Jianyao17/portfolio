import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { LocaleProvider } from '@/i18n/LocaleProvider'

import { PortfolioPage } from './PortfolioPage'

const renderDesign = () =>
  render(
    <LocaleProvider>
      <PortfolioPage />
    </LocaleProvider>,
  )

beforeEach(() => {
  window.localStorage.clear()
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
})

afterEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('PortfolioPage', () => {
  it('renders a single h1 and the four section headings', () => {
    renderDesign()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2, name: 'Spesialisasi' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Pengalaman' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Proyek' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Edukasi' })).toBeInTheDocument()
  })

  it('links the navbar shortcuts to the page sections', () => {
    renderDesign()

    const nav = screen.getByRole('navigation', { name: 'Navigasi utama' })

    expect(within(nav).getByRole('link', { name: 'Pengalaman' })).toHaveAttribute(
      'href',
      '#experience',
    )
    expect(within(nav).getByRole('link', { name: 'Proyek' })).toHaveAttribute('href', '#projects')
    expect(within(nav).getByRole('link', { name: 'Edukasi' })).toHaveAttribute('href', '#education')
  })

  it('switches the language from the navbar control', () => {
    renderDesign()

    expect(document.documentElement.lang).toBe('id')
    expect(document.title).toContain('Portofolio')
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toContain('Portofolio Arief Wiradarma Tan')

    fireEvent.click(screen.getByRole('button', { name: 'Gunakan bahasa Inggris' }))

    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toContain('Portfolio')
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toContain('Portfolio of Arief Wiradarma Tan')
  })

  it('opens a project dialog, steps through its media, and closes with escape', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'Lihat detail: Github-Analyzer' }))

    const dialog = screen.getByRole('dialog', { name: 'Github-Analyzer' })
    expect(within(dialog).getByRole('button', { name: 'Tutup' })).toHaveFocus()
    expect(
      within(dialog).getByRole('img', {
        name: 'Ringkasan README dan statistik repositori di Github-Analyzer',
      }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByRole('img', {
        name: 'Panel relasi node pada visualisasi graf Github-Analyzer',
      }),
    ).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Gambar berikutnya' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('closes the image preview before the project dialog on escape', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'Lihat detail: Github-Analyzer' }))
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Ringkasan README dan statistik repositori di Github-Analyzer',
      }),
    )

    expect(screen.getByRole('dialog', { name: 'Pratinjau gambar' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Pratinjau gambar' })).not.toBeInTheDocument(),
    )
    expect(screen.getByRole('dialog', { name: 'Github-Analyzer' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(document.body.style.overflow).toBe('')
  })

  it('zooms a project image into a full-page preview', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'Lihat detail: Github-Analyzer' }))
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Ringkasan README dan statistik repositori di Github-Analyzer',
      }),
    )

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

    const card = screen.getByRole('heading', { name: 'Web Developer Intern' }).closest('article')

    if (!(card instanceof HTMLElement)) {
      throw new Error('Experience card not found')
    }

    const toggle = within(card).getByRole('button', { name: 'Lihat detail' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })

  it('shows a short description without a show/hide control', () => {
    renderDesign()

    const card = screen
      .getByRole('heading', { name: 'Teknik Jaringan Komputer' })
      .closest('article')

    if (!(card instanceof HTMLElement)) {
      throw new Error('Education card not found')
    }

    expect(within(card).queryByRole('button', { name: 'Lihat detail' })).not.toBeInTheDocument()
  })

  it('shows a scroll-to-top control after scrolling', () => {
    renderDesign()

    expect(screen.queryByRole('button', { name: 'Kembali ke atas' })).not.toBeInTheDocument()

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 400 })
    fireEvent.scroll(window)

    expect(screen.getByRole('button', { name: 'Kembali ke atas' })).toBeInTheDocument()
  })
})
