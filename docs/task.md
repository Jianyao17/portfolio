# Task: Migrasi Starlit Witch Menjadi Desain Tunggal

Tracking progres implementasi. Rencana lengkap: [MIGRATION-PLAN.md](./MIGRATION-PLAN.md).

## Fase 0 — Dokumentasi

- [x] `docs/MIGRATION-PLAN.md`
- [x] `docs/task.md`

## Fase 1 — Flatten & pindahkan kode Starlit Witch

- [x] Buat folder `src/sections`, `src/components/{layout,portfolio,ui}`
- [x] Pindahkan 5 section ke `src/sections/`
- [x] Pindahkan Navbar/Footer/Starfield ke `src/components/layout/`
- [x] Pindahkan komponen fitur ke `src/components/portfolio/`
- [x] Pindahkan komponen umum ke `src/components/ui/`
- [x] Perbarui semua import ke path baru
- [x] Tulis ulang `index.tsx` → `src/app/PortfolioPage.tsx` (pindahkan `<main id="main-content">`, chart band ke Starfield)

## Fase 2 — Gabungkan token

- [x] Gabung palet Starlit Witch ke `src/styles/tokens.css` sebagai `:root` + `[data-theme='dark']`
- [x] Hapus scoping `[data-variant='starlit-witch']`
- [x] Pertahankan token scrollbar
- [x] Bersihkan preset font di `src/styles/index.css`
- [x] Tambah mapping `--font-serif` di `@theme inline`

## Fase 3 — Rombak app shell

- [x] `App.tsx` → Providers + SkipLink + PortfolioPage
- [x] Hapus router, routes, RootLayout, GalleryPage, PreviewPage, NotFoundPage
- [x] Hapus seluruh `src/designs/`
- [x] Hapus `DevToolbar`, `ExpandableCard`, `PageFallback`
- [x] Hapus dependensi `react-router-dom` dari `package.json` + sinkronkan lockfile

## Fase 4 — Bersihkan i18n & shell

- [x] Audit `src/i18n/dictionaries.ts` (hapus key galeri/preview/toolbar lama)
- [x] Rename `baseline.footerNote` → `footer.note`
- [x] Perbarui `index.html` (title & description)

## Fase 5 — Test

- [x] Pindahkan `starlit-witch.test.tsx` → `src/app/PortfolioPage.test.tsx`
- [x] Hapus test desain lain, registry, gallery, preview, router
- [x] Pertahankan content/localize/locale-storage test

## Fase 6 — Dokumentasi akhir

- [x] Rewrite `README.md`
- [x] Perbarui `AGENTS.md`

## Verifikasi

- [x] `npm run format:check`
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run test` (22 tests)
- [x] `npm run build`

Semua hijau. Sisa pekerjaan opsional: verifikasi visual manual (`npm run dev`) untuk kedua tema/bahasa, dan cek build sub-path `VITE_BASE_PATH`.
