import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LocaleProvider } from '@/i18n/LocaleProvider'

import { BaselineDesign } from './index'

const renderBaseline = () =>
  render(
    <LocaleProvider>
      <BaselineDesign />
    </LocaleProvider>,
  )

const getFirstToggle = (regionName: string): HTMLElement => {
  const region = screen.getByRole('region', { name: regionName })
  const [toggle] = within(region).getAllByRole('button', { name: 'Lihat detail' })

  if (!toggle) {
    throw new Error(`expected a details toggle inside the ${regionName} region`)
  }

  return toggle
}

describe('BaselineDesign structure', () => {
  it('renders the decorative hero illustration without the avatar or eyebrow', () => {
    const { container } = renderBaseline()

    expect(container.querySelectorAll('img[alt=""]')).toHaveLength(1)
    expect(screen.queryByAltText(/Nama Anda/)).toBeNull()
    expect(screen.queryByText(/Portofolio 2026|Portfolio 2026/)).toBeNull()
  })

  it('renders dictionary-labelled social icon links instead of CTA text', () => {
    renderBaseline()

    const socials = screen.getByRole('list', { name: 'Tautan sosial' })

    expect(within(socials).getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
    expect(within(socials).getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
    expect(within(socials).getByRole('link', { name: 'Email' })).toBeInTheDocument()
    expect(screen.queryByText('Lihat karya')).toBeNull()
    expect(screen.queryByText('Hubungi saya')).toBeNull()
  })

  it('expands the first experience entry on demand', () => {
    renderBaseline()

    const toggle = getFirstToggle('Pengalaman')
    const highlight = 'Memangkas waktu muat halaman dasbor sekitar 30 persen.'

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(highlight)).toBeNull()

    fireEvent.click(toggle)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(highlight)).toBeInTheDocument()
    expect(toggle).toHaveTextContent('Sembunyikan detail')
  })

  it('expands the first education entry on demand', () => {
    renderBaseline()

    const toggle = getFirstToggle('Edukasi')
    const highlight = 'Asisten praktikum untuk mata kuliah pemrograman web.'

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(highlight)).toBeNull()

    fireEvent.click(toggle)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(highlight)).toBeInTheDocument()
    expect(toggle).toHaveTextContent('Sembunyikan detail')
  })
})
