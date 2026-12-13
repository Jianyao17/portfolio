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
    expect(screen.getByRole('heading', { level: 2, name: 'Specializations' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Education' })).toBeInTheDocument()
  })

  it('links the navbar shortcuts to the page sections', () => {
    renderDesign()

    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })

    expect(within(nav).getByRole('link', { name: 'Experience' })).toHaveAttribute(
      'href',
      '#experience',
    )
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects')
    expect(within(nav).getByRole('link', { name: 'Education' })).toHaveAttribute(
      'href',
      '#education',
    )
  })

  it('switches the language from the navbar control', () => {
    renderDesign()

    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toContain('Portfolio')
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toContain('Portfolio of Arief Wiradarma Tan')

    fireEvent.click(screen.getByRole('button', { name: 'Use Indonesian' }))

    expect(screen.getByRole('navigation', { name: 'Navigasi utama' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Pengalaman' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('id')
    expect(document.title).toContain('Portofolio')
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toContain('Portofolio Arief Wiradarma Tan')
  })

  it('opens a project dialog, steps through its media, and closes with escape', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'View details: Github-Analyzer' }))

    const dialog = screen.getByRole('dialog', { name: 'Github-Analyzer' })
    expect(within(dialog).getByRole('button', { name: 'Close' })).toHaveFocus()
    expect(
      within(dialog).getByRole('img', {
        name: 'README overview and repository statistics in Github-Analyzer',
      }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByRole('img', {
        name: 'Node relations panel in the Github-Analyzer graph visualization',
      }),
    ).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Next image' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('closes the image preview before the project dialog on escape', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'View details: Github-Analyzer' }))
    fireEvent.click(
      screen.getByRole('button', {
        name: 'README overview and repository statistics in Github-Analyzer',
      }),
    )

    expect(screen.getByRole('dialog', { name: 'Image preview' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Image preview' })).not.toBeInTheDocument(),
    )
    expect(screen.getByRole('dialog', { name: 'Github-Analyzer' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(document.body.style.overflow).toBe('')
  })

  it('zooms a project image into a full-page preview', async () => {
    renderDesign()

    fireEvent.click(screen.getByRole('button', { name: 'View details: Github-Analyzer' }))
    fireEvent.click(
      screen.getByRole('button', {
        name: 'README overview and repository statistics in Github-Analyzer',
      }),
    )

    const preview = screen.getByRole('dialog', { name: 'Image preview' })
    fireEvent.click(within(preview).getByRole('button', { name: 'Close' }))

    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Image preview' })).not.toBeInTheDocument(),
    )
  })

  it('toggles the theme from the navbar control', () => {
    renderDesign()

    const toggle = screen.getByRole('button', { name: 'Toggle theme' })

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

    const toggle = within(card).getByRole('button', { name: 'Show details' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })

  it('shows a short description without a show/hide control', () => {
    renderDesign()

    const card = screen
      .getByRole('heading', { name: 'Computer Network Engineering' })
      .closest('article')

    if (!(card instanceof HTMLElement)) {
      throw new Error('Education card not found')
    }

    expect(within(card).queryByRole('button', { name: 'Show details' })).not.toBeInTheDocument()
  })

  it('shows a scroll-to-top control after scrolling', () => {
    renderDesign()

    expect(screen.queryByRole('button', { name: 'Back to top' })).not.toBeInTheDocument()

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 400 })
    fireEvent.scroll(window)

    expect(screen.getByRole('button', { name: 'Back to top' })).toBeInTheDocument()
  })
})
