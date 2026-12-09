import avatarImage from '@/assets/profile/avatar.svg'
import heroIllustration from '@/assets/hero/illustration.svg'
import internshipDemo from '@/assets/experience/internship-frontend/demo.svg'
import hackathonAward from '@/assets/experience/hackathon-2025/award.svg'
import hackathonDemo from '@/assets/experience/hackathon-2025/demo.svg'
import kasirinCover from '@/assets/projects/kasirin/cover.svg'
import kasirinShot1 from '@/assets/projects/kasirin/shot-1.svg'
import kasirinShot2 from '@/assets/projects/kasirin/shot-2.svg'
import jadwalKelasCover from '@/assets/projects/jadwal-kelas/cover.svg'
import studiKasusCover from '@/assets/projects/studi-kasus-desain/cover.svg'
import degreeCertificate from '@/assets/education/s1-informatika/certificate.svg'
import dicodingCertificate from '@/assets/education/dicoding-web-dasar/certificate.svg'

import type { PortfolioContent } from './types'

/**
 * Single bilingual content source. Prose is `LocalizedText`; proper nouns and
 * brand names stay single strings. Images are imported from `src/assets` so the
 * build applies hashing and the GitHub Pages base path automatically.
 */
export const portfolio: PortfolioContent = {
  schemaVersion: 1,
  sections: ['hero', 'specializations', 'experience', 'projects', 'education'],

  profile: {
    name: 'Nama Anda',
    role: { id: 'Pengembang Frontend', en: 'Frontend Developer' },
    location: { city: 'Bandung', country: 'Indonesia' },
    email: 'halo@contoh.com',
    resumeUrl: 'https://contoh.com/cv/nama-anda',
    socials: [
      {
        id: 'linkedin',
        label: { id: 'LinkedIn', en: 'LinkedIn' },
        href: 'https://contoh.com/linkedin/nama-anda',
        iconKey: 'linkedin',
        handle: '@nama-anda',
      },
      {
        id: 'github',
        href: 'https://contoh.com/github/nama-anda',
        iconKey: 'github',
        handle: '@nama-anda',
      },
      {
        id: 'email',
        label: { id: 'Kirim email', en: 'Send email' },
        href: 'mailto:halo@contoh.com',
        iconKey: 'email',
      },
    ],
    avatar: {
      src: avatarImage,
      alt: { id: 'Potret placeholder Nama Anda', en: 'Placeholder portrait of Nama Anda' },
      width: 400,
      height: 400,
    },
  },

  hero: {
    headline: {
      id: 'Membangun antarmuka web yang cepat, aksesibel, dan menyenangkan dipakai.',
      en: 'Building web interfaces that are fast, accessible, and a joy to use.',
    },
    intro: {
      id: 'Saya pengembang frontend yang suka mengubah kebutuhan rumit menjadi antarmuka sederhana. Sehari-hari saya menyeimbangkan detail visual dengan performa dan aksesibilitas.',
      en: 'I am a frontend developer who enjoys turning complicated requirements into simple interfaces. Day to day I balance visual detail with performance and accessibility.',
    },
    illustration: {
      src: heroIllustration,
      alt: { id: '', en: '' },
      width: 720,
      height: 560,
      decorative: true,
    },
  },

  skills: [
    { id: 'react', name: 'React', categoryId: 'frontend', iconKey: 'react' },
    { id: 'typescript', name: 'TypeScript', categoryId: 'frontend', iconKey: 'typescript' },
    { id: 'tailwind-css', name: 'Tailwind CSS', categoryId: 'frontend', iconKey: 'tailwind-css' },
    { id: 'nextjs', name: 'Next.js', categoryId: 'frontend', iconKey: 'nextjs' },
    { id: 'nodejs', name: 'Node.js', categoryId: 'backend', iconKey: 'nodejs' },
    { id: 'postgresql', name: 'PostgreSQL', categoryId: 'backend', iconKey: 'postgresql' },
    { id: 'figma', name: 'Figma', categoryId: 'design', iconKey: 'figma' },
    { id: 'git', name: 'Git', categoryId: 'tooling', iconKey: 'git' },
    { id: 'vitest', name: 'Vitest', categoryId: 'tooling', iconKey: 'vitest' },
  ],

  skillCategories: [
    { id: 'frontend', label: { id: 'Frontend', en: 'Frontend' } },
    { id: 'backend', label: { id: 'Backend', en: 'Backend' } },
    { id: 'design', label: { id: 'Desain', en: 'Design' } },
    { id: 'tooling', label: { id: 'Perkakas', en: 'Tooling' } },
  ],

  specializations: [
    {
      id: 'frontend-engineering',
      title: { id: 'Rekayasa Frontend', en: 'Frontend Engineering' },
      description: {
        id: 'Membangun antarmuka yang aksesibel, responsif, dan mudah dirawat dengan React dan TypeScript.',
        en: 'Building accessible, responsive, and maintainable interfaces with React and TypeScript.',
      },
      iconKey: 'code',
      skillIds: ['react', 'typescript', 'tailwind-css'],
    },
    {
      id: 'fullstack-delivery',
      title: { id: 'Pengiriman Fullstack', en: 'Fullstack Delivery' },
      description: {
        id: 'Menghubungkan antarmuka ke API dan basis data agar fitur benar-benar sampai ke pengguna akhir.',
        en: 'Connecting interfaces to APIs and databases so features actually reach the end user.',
      },
      iconKey: 'layers',
      skillIds: ['nextjs', 'nodejs', 'postgresql'],
    },
  ],

  experiences: [
    {
      id: 'internship-frontend',
      kind: 'internship',
      title: { id: 'Magang Pengembang Frontend', en: 'Frontend Developer Intern' },
      organization: { name: 'PT Contoh Teknologi', href: 'https://contoh.com/pt-contoh' },
      period: { start: '2025-06', end: '2025-08' },
      location: { city: 'Jakarta', country: 'Indonesia', mode: 'hybrid' },
      summary: {
        id: 'Mengembangkan komponen antarmuka untuk dasbor internal bersama tim produk dan desain.',
        en: 'Built interface components for an internal dashboard alongside the product and design teams.',
      },
      highlights: [
        {
          id: 'Memangkas waktu muat halaman dasbor sekitar 30 persen.',
          en: 'Cut the dashboard page load time by roughly 30 percent.',
        },
        {
          id: 'Menulis dokumentasi komponen yang dipakai ulang oleh tiga tim.',
          en: 'Wrote component documentation reused by three teams.',
        },
      ],
      skillIds: ['react', 'typescript', 'tailwind-css'],
      links: [
        { label: { id: 'Lihat demo', en: 'View demo' }, href: 'https://contoh.com/demo/magang' },
      ],
      media: [
        {
          src: internshipDemo,
          alt: {
            id: 'Tangkapan layar demo dasbor saat magang',
            en: 'Screenshot of the internship dashboard demo',
          },
          width: 1200,
          height: 750,
        },
      ],
    },
    {
      id: 'freelance-ui',
      kind: 'freelance',
      title: { id: 'Insinyur UI Lepas', en: 'Freelance UI Engineer' },
      role: { id: 'Kontraktor lepas', en: 'Independent contractor' },
      organization: { name: 'Klien UMKM Contoh', href: 'https://contoh.com/klien-umkm' },
      period: { start: '2024-09', end: null },
      location: { city: 'Bandung', country: 'Indonesia', mode: 'remote' },
      summary: {
        id: 'Merancang dan membangun situs pemesanan untuk beberapa usaha kecil.',
        en: 'Designed and built booking sites for several small businesses.',
      },
      highlights: [
        {
          id: 'Menyatukan sistem desain ringan untuk mempercepat pekerjaan berikutnya.',
          en: 'Consolidated a lightweight design system to speed up the next engagements.',
        },
      ],
      skillIds: ['nextjs', 'figma', 'tailwind-css'],
      links: [
        {
          label: { id: 'Studi kasus', en: 'Case study' },
          href: 'https://contoh.com/studi-kasus/klien-umkm',
        },
      ],
    },
    {
      id: 'hackathon-2025',
      kind: 'competition',
      title: { id: 'Hackathon Nasional 2025', en: 'National Hackathon 2025' },
      role: { id: 'Ketua Tim', en: 'Team Lead' },
      organization: { name: 'Penyelenggara Contoh', href: 'https://contoh.com/hackathon' },
      period: { start: '2025-10', end: '2025-10' },
      location: { city: 'Surabaya', country: 'Indonesia', mode: 'onsite' },
      summary: {
        id: 'Memimpin tim berisi empat orang membangun aplikasi kasir dalam 36 jam.',
        en: 'Led a four-person team to build a point-of-sale app in 36 hours.',
      },
      highlights: [
        {
          id: 'Memenangkan kategori produk untuk usaha mikro.',
          en: 'Won the category for micro-business products.',
        },
      ],
      skillIds: ['react', 'typescript', 'nodejs'],
      award: {
        rank: 2,
        label: { id: 'Juara 2', en: '2nd Place' },
        scope: { id: 'Nasional', en: 'National' },
        organizer: 'Penyelenggara Contoh',
      },
      media: [
        {
          src: hackathonAward,
          alt: {
            id: 'Tim menerima penghargaan hackathon',
            en: 'Team receiving the hackathon award',
          },
          width: 1200,
          height: 750,
        },
        {
          src: hackathonDemo,
          alt: {
            id: 'Demo aplikasi kasir saat penjurian',
            en: 'Point-of-sale app demo during judging',
          },
          width: 1200,
          height: 750,
        },
      ],
      links: [
        { label: { id: 'Lihat demo', en: 'View demo' }, href: 'https://contoh.com/demo/hackathon' },
      ],
      relatedProjectId: 'kasirin',
    },
  ],

  projectCategories: [
    { id: 'web-app', label: { id: 'Aplikasi Web', en: 'Web App' } },
    { id: 'ui-ux', label: { id: 'UI/UX', en: 'UI/UX' } },
    { id: 'open-source', label: { id: 'Sumber Terbuka', en: 'Open Source' } },
  ],

  projects: [
    {
      id: 'kasirin',
      title: { id: 'Kasirin', en: 'Kasirin' },
      tagline: {
        id: 'Aplikasi kasir ringan untuk UMKM',
        en: 'A lightweight point-of-sale app for small businesses',
      },
      description: {
        id: 'Aplikasi kasir web yang membantu warung mencatat penjualan harian dan stok tanpa perangkat khusus. Antarmukanya dirancang untuk layar kecil dan koneksi lambat.',
        en: 'A web point-of-sale app that helps small shops record daily sales and stock without special hardware. The interface is designed for small screens and slow connections.',
      },
      categoryIds: ['web-app', 'ui-ux'],
      skillIds: ['react', 'typescript', 'tailwind-css'],
      cover: {
        src: kasirinCover,
        alt: { id: 'Tangkapan layar beranda Kasirin', en: 'Kasirin home screen screenshot' },
        width: 1200,
        height: 750,
      },
      media: [
        {
          src: kasirinShot1,
          alt: { id: 'Halaman transaksi Kasirin', en: 'Kasirin transaction screen' },
          width: 1200,
          height: 750,
        },
        {
          src: kasirinShot2,
          alt: { id: 'Halaman laporan stok Kasirin', en: 'Kasirin stock report screen' },
          width: 1200,
          height: 750,
        },
      ],
      links: [
        { label: { id: 'Live', en: 'Live' }, href: 'https://contoh.com/kasirin' },
        {
          label: { id: 'Repositori', en: 'Repository' },
          href: 'https://contoh.com/github/kasirin',
        },
      ],
    },
    {
      id: 'jadwal-kelas',
      title: { id: 'Jadwal Kelas', en: 'Class Schedule' },
      tagline: {
        id: 'Penjadwalan kelas yang bisa dibagikan',
        en: 'Shareable class scheduling',
      },
      description: {
        id: 'Alat sumber terbuka untuk menyusun jadwal kelas mingguan yang bisa dibagikan lewat tautan. Dosen dan mahasiswa melihat perubahan yang sama secara langsung.',
        en: 'An open-source tool for composing weekly class schedules that can be shared by link. Lecturers and students see the same changes live.',
      },
      categoryIds: ['web-app', 'open-source'],
      skillIds: ['nextjs', 'typescript', 'postgresql'],
      cover: {
        src: jadwalKelasCover,
        alt: { id: 'Tangkapan layar halaman jadwal kelas', en: 'Class schedule page screenshot' },
        width: 1200,
        height: 750,
      },
      links: [{ label: { id: 'Live', en: 'Live' }, href: 'https://contoh.com/jadwal-kelas' }],
    },
    {
      id: 'studi-kasus-desain',
      title: { id: 'Studi Kasus Desain', en: 'Design Case Study' },
      tagline: {
        id: 'Catatan proses desain antarmuka',
        en: 'Notes on an interface design process',
      },
      description: {
        id: 'Dokumentasi proses dari riset pengguna sampai prototipe akhir untuk sebuah aplikasi komunitas. Menjelaskan keputusan desain beserta hasil pengujiannya.',
        en: 'Documentation of the process from user research to the final prototype for a community app. It explains the design decisions and the test results.',
      },
      categoryIds: ['ui-ux'],
      skillIds: ['figma'],
      cover: {
        src: studiKasusCover,
        alt: { id: 'Sampul studi kasus desain', en: 'Design case study cover' },
        width: 1200,
        height: 750,
      },
      links: [
        {
          label: { id: 'Baca studi kasus', en: 'Read case study' },
          href: 'https://contoh.com/studi-kasus-desain',
        },
      ],
    },
  ],

  education: [
    {
      id: 's1-informatika',
      kind: 'degree',
      title: { id: 'S1 Teknik Informatika', en: 'B.Sc. in Informatics' },
      institution: { name: 'Universitas Contoh', href: 'https://contoh.com/kampus' },
      period: { start: '2022-08', end: null },
      location: { city: 'Bandung', country: 'Indonesia' },
      description: {
        id: 'Menempuh pendidikan sarjana dengan fokus rekayasa perangkat lunak dan interaksi manusia-komputer.',
        en: 'Pursuing a bachelor degree focused on software engineering and human-computer interaction.',
      },
      highlights: [
        {
          id: 'Asisten praktikum untuk mata kuliah pemrograman web.',
          en: 'Teaching assistant for the web programming course.',
        },
      ],
      degree: {
        level: 'S1',
        field: { id: 'Teknik Informatika', en: 'Informatics' },
        gpa: { value: 3.72, scale: 4 },
      },
      media: [
        {
          src: degreeCertificate,
          alt: {
            id: 'Gambar placeholder dokumen akademik',
            en: 'Placeholder image of an academic document',
          },
          width: 1200,
          height: 850,
        },
      ],
      status: 'in-progress',
    },
    {
      id: 'dicoding-web-dasar',
      kind: 'course',
      title: {
        id: 'Belajar Dasar Pemrograman Web',
        en: 'Web Programming Fundamentals',
      },
      institution: { name: 'Dicoding Indonesia', href: 'https://contoh.com/dicoding' },
      period: { start: '2024-03', end: '2024-03' },
      description: {
        id: 'Kelas dasar yang membahas struktur HTML, CSS, dan JavaScript untuk membangun halaman web pertama.',
        en: 'An introductory course covering HTML, CSS, and JavaScript to build a first web page.',
      },
      highlights: [
        {
          id: 'Menyelesaikan seluruh kuis dan proyek akhir dengan nilai baik.',
          en: 'Completed all quizzes and the final project with a good score.',
        },
      ],
      credential: {
        id: 'CERT-0001-2024',
        url: 'https://contoh.com/sertifikat/0001',
        issuedAt: '2024-03',
        skillIds: ['typescript'],
      },
      media: [
        {
          src: dicodingCertificate,
          alt: {
            id: 'Sertifikat kelas dasar pemrograman web',
            en: 'Certificate for the web programming fundamentals course',
          },
          width: 1200,
          height: 850,
        },
      ],
      status: 'completed',
    },
  ],
}
