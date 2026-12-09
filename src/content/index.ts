import type { Locale } from '@/i18n/locales'

import type { PortfolioContent } from './types'

const id: PortfolioContent = {
  profile: {
    name: 'Nama Anda',
    role: 'Peran Anda',
    tagline:
      'Ini adalah teks pengganti. Ganti dengan ringkasan singkat tentang diri Anda dan pekerjaan yang Anda lakukan.',
    location: 'Kota, Indonesia',
    email: 'halo@contoh.com',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-handle' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  ],
  projects: [
    {
      id: 'project-one',
      title: 'Proyek Satu',
      description:
        'Deskripsi pengganti untuk proyek pertama. Jelaskan masalah dan hasilnya secara singkat.',
      year: '2025',
      tags: ['Pengganti', 'Web'],
      href: '#',
    },
    {
      id: 'project-two',
      title: 'Proyek Dua',
      description: 'Deskripsi pengganti untuk proyek kedua. Gunakan dua sampai tiga kalimat saja.',
      year: '2024',
      tags: ['Pengganti', 'Desain'],
    },
  ],
  skillGroups: [{ title: 'Keahlian', items: ['Contoh keahlian', 'Contoh lainnya'] }],
}

const en: PortfolioContent = {
  profile: {
    name: 'Your Name',
    role: 'Your Role',
    tagline:
      'This is placeholder text. Replace it with a short summary of who you are and the work you do.',
    location: 'City, Country',
    email: 'hello@example.com',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-handle' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  ],
  projects: [
    {
      id: 'project-one',
      title: 'Project One',
      description:
        'Placeholder description for the first project. Describe the problem and outcome briefly.',
      year: '2025',
      tags: ['Placeholder', 'Web'],
      href: '#',
    },
    {
      id: 'project-two',
      title: 'Project Two',
      description:
        'Placeholder description for the second project. Keep it to two or three sentences.',
      year: '2024',
      tags: ['Placeholder', 'Design'],
    },
  ],
  skillGroups: [{ title: 'Skills', items: ['Example skill', 'Another example'] }],
}

export const contentByLocale: Record<Locale, PortfolioContent> = { id, en }
