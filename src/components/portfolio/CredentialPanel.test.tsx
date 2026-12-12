import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LocaleProvider } from '@/i18n/LocaleProvider'

import type { Credential, ImageAsset } from '@/content/types'
import type { Resolved } from '@/i18n/localize'

import { CredentialPanel } from './CredentialPanel'

const credential: Resolved<Credential> = {
  id: 'BNSP-2026-001',
  issuedAt: '2026-01',
  url: 'https://example.com/verify/bnsp-2026-001',
}

const certificate = (name: string): Resolved<ImageAsset> => ({
  src: `/assets/${name}.webp`,
  alt: `Sertifikat ${name}`,
  width: 1200,
  height: 850,
})

const renderPanel = (media?: readonly Resolved<ImageAsset>[]) =>
  render(
    <LocaleProvider>
      <CredentialPanel credential={credential} media={media} />
    </LocaleProvider>,
  )

describe('CredentialPanel', () => {
  it('renders every certificate image and opens the cover in the preview', async () => {
    renderPanel([certificate('kompetensi'), certificate('pelatihan')])

    const cover = screen.getByRole('button', { name: 'Sertifikat kompetensi' })
    expect(screen.getByRole('button', { name: 'Sertifikat pelatihan' })).toBeInTheDocument()

    fireEvent.click(cover)

    const dialog = screen.getByRole('dialog', { name: 'Pratinjau gambar' })
    expect(within(dialog).getByRole('img', { name: 'Sertifikat kompetensi' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(cover).toHaveFocus()
  })

  it('keeps the credential details and verify link without an image', () => {
    renderPanel()

    expect(screen.getByText('BNSP-2026-001')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Verifikasi sertifikat' })).toHaveAttribute(
      'href',
      'https://example.com/verify/bnsp-2026-001',
    )
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
