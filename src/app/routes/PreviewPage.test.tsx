import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { portfolio } from '@/content'
import { LocaleProvider } from '@/i18n/LocaleProvider'

import { PreviewPage } from './PreviewPage'

const renderPreview = (path: string) => {
  render(
    <LocaleProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/preview/:variant" element={<PreviewPage />} />
        </Routes>
      </MemoryRouter>
    </LocaleProvider>,
  )
}

describe('PreviewPage', () => {
  it('shows a not-found state with a way back for unknown slugs', () => {
    renderPreview('/preview/does-not-exist')

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/tidak ditemukan/i)
    expect(screen.getByRole('link', { name: /kembali ke galeri/i })).toHaveAttribute('href', '/')
  })

  it('renders the baseline variant from the content model', async () => {
    renderPreview('/preview/baseline')

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: portfolio.hero.headline.id },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(0)
    expect(screen.getByText(portfolio.profile.name)).toBeInTheDocument()
  })
})
