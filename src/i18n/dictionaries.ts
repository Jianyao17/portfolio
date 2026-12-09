import type { Locale } from './locales'

const id = {
  'app.title': 'Portofolio — Galeri Desain',
  'app.loading': 'Memuat…',
  'a11y.skipToContent': 'Lewati ke konten utama',
  'gallery.eyebrow': 'Galeri desain',
  'gallery.title': 'Pilih arah visual untuk portofolio ini',
  'gallery.intro':
    'Setiap kartu adalah varian desain yang memakai konten dan token yang sama. Buka pratinjau untuk melihatnya sebagai halaman penuh.',
  'gallery.openPreview': 'Lihat pratinjau',
  'preview.loading': 'Memuat varian desain…',
  'notFound.eyebrow': 'Tidak ditemukan',
  'notFound.title': 'Varian desain tidak ditemukan',
  'notFound.body':
    'Tautan ini mungkin sudah berubah atau variannya belum terdaftar. Kembali ke galeri untuk melihat pilihan yang tersedia.',
  'notFound.backToGallery': 'Kembali ke galeri',
  'toolbar.label': 'Kontrol pengembangan',
  'toolbar.language': 'Bahasa',
  'toolbar.localeId': 'ID',
  'toolbar.localeEn': 'EN',
  'toolbar.useIndonesian': 'Gunakan Bahasa Indonesia',
  'toolbar.useEnglish': 'Gunakan bahasa Inggris',
  'toolbar.variant': 'Varian desain',
  'toolbar.variantPlaceholder': 'Pilih varian',
  'toolbar.galleryLink': 'Galeri',
  'baseline.placeholder': 'Konten contoh',
  'baseline.viewWork': 'Lihat proyek',
  'baseline.contact': 'Hubungi saya',
  'baseline.projectsTitle': 'Proyek pilihan',
  'baseline.projectsIntro': 'Contoh isi — struktur konten final akan ditentukan nanti.',
  'baseline.projectsEmpty': 'Belum ada proyek untuk ditampilkan.',
  'baseline.openProject': 'Buka detail',
  'baseline.footerNote': 'Dibangun sebagai pratinjau desain.',
} as const

export type UiStringKey = keyof typeof id

const en: Record<UiStringKey, string> = {
  'app.title': 'Portfolio — Design Gallery',
  'app.loading': 'Loading…',
  'a11y.skipToContent': 'Skip to main content',
  'gallery.eyebrow': 'Design gallery',
  'gallery.title': 'Pick a visual direction for this portfolio',
  'gallery.intro':
    'Each card is a design variant built on the same content and tokens. Open a preview to see it as a full page.',
  'gallery.openPreview': 'Open preview',
  'preview.loading': 'Loading design variant…',
  'notFound.eyebrow': 'Not found',
  'notFound.title': 'Design variant not found',
  'notFound.body':
    'This link may have changed or the variant is not registered yet. Head back to the gallery to see the available options.',
  'notFound.backToGallery': 'Back to gallery',
  'toolbar.label': 'Development controls',
  'toolbar.language': 'Language',
  'toolbar.localeId': 'ID',
  'toolbar.localeEn': 'EN',
  'toolbar.useIndonesian': 'Use Indonesian',
  'toolbar.useEnglish': 'Use English',
  'toolbar.variant': 'Design variant',
  'toolbar.variantPlaceholder': 'Choose variant',
  'toolbar.galleryLink': 'Gallery',
  'baseline.placeholder': 'Placeholder content',
  'baseline.viewWork': 'View projects',
  'baseline.contact': 'Contact me',
  'baseline.projectsTitle': 'Selected projects',
  'baseline.projectsIntro': 'Placeholder content — the final content model will be defined later.',
  'baseline.projectsEmpty': 'No projects to show yet.',
  'baseline.openProject': 'Open details',
  'baseline.footerNote': 'Built as a design preview.',
}

export const dictionaries: Record<Locale, Record<UiStringKey, string>> = { id, en }
