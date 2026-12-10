import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { LocaleProvider } from '@/i18n/LocaleProvider'
import { dictionaries } from '@/i18n/dictionaries'

import { EditorialMinimalDesign } from './index'

const copy = dictionaries.id

const originalMatchMedia = window.matchMedia

const setSystemTheme = (dark: boolean) => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: dark && query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }),
  })
}

const renderDesign = () =>
  render(
    <LocaleProvider>
      <EditorialMinimalDesign />
    </LocaleProvider>,
  )

beforeEach(() => {
  window.localStorage.clear()
  setSystemTheme(false)
})

afterEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
  Object.defineProperty(window, 'matchMedia', { writable: true, value: originalMatchMedia })
})

describe('EditorialMinimalDesign structure', () => {
  it('renders exactly one h1 and the four content section headings', () => {
    renderDesign()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(
      screen.getByRole('heading', { level: 2, name: copy['specializations.title'] }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: copy['experience.title'] }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: copy['projects.title'] }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: copy['education.title'] }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4)
  })

  it('filters projects by category with a pressed state', () => {
    renderDesign()

    const filter = screen.getByRole('group', { name: copy['projects.filterLabel'] })
    const openSource = within(filter).getByRole('button', { name: 'Sumber Terbuka' })

    expect(openSource).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('heading', { level: 3, name: 'Kasirin' })).toBeInTheDocument()

    fireEvent.click(openSource)

    expect(openSource).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByRole('heading', { level: 3, name: 'Kasirin' })).toBeNull()
    expect(screen.getByRole('heading', { level: 3, name: 'Jadwal Kelas' })).toBeInTheDocument()
  })

  it('expands an experience row from its body while its links stay usable', () => {
    renderDesign()

    const region = screen.getByRole('region', { name: copy['experience.title'] })
    const [toggle] = within(region).getAllByRole('button', { name: copy['ui.showDetails'] })

    if (!toggle) {
      throw new Error('expected a details toggle in the experience section')
    }

    const row = toggle.closest('article')

    if (row === null) {
      throw new Error('expected the details toggle to live inside the row article')
    }

    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(row)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveTextContent(copy['ui.hideDetails'])

    fireEvent.click(within(row).getByRole('link', { name: 'Lihat demo' }))

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })

  it('starts light under a light system preference and toggles to dark', () => {
    renderDesign()

    const toggle = screen.getByRole('button', { name: copy['theme.toggle'] })

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(toggle)

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
  })
})
