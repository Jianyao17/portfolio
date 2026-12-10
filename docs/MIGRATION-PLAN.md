# Rencana Migrasi: Starlit Witch Menjadi Desain Tunggal

> Dokumen ini adalah rencana refactor/migrasi. Setelah disetujui, langkah pertama implementasi adalah menyalin dokumen ini ke `docs/MIGRATION-PLAN.md` di repo, lalu mengerjakan fase-fase di bawah.

## 1. Tujuan

- Menjadikan **Starlit Witch** satu-satunya desain portofolio.
- Menghapus desain lain (baseline, editorial-minimal, grid-ares) beserta "pondasi perbandingan" (galeri `/`, route `/preview/:variant`, registry varian, DevToolbar).
- Merapikan struktur agar **tanggung jawab tiap bagian jelas** dan kode lebih sederhana.
- Menjaga semua aturan di `AGENTS.md` (typecheck, lint, test, build hijau; aksesibilitas; i18n `id`/`en`; GitHub Pages).

## 2. Analisis Kondisi Saat Ini

Aplikasi sekarang adalah **playground perbandingan desain**, bukan portofolio jadi:

- `src/designs/registry.ts` mendaftarkan 4 varian via `lazy()`. Semua bergantung pada abstraksi `designs/<slug>`.
- Routing: `/` = galeri (`GalleryPage`), `/preview/:variant` = `PreviewPage` yang memuat varian dari registry, `*` = `NotFoundPage`.
- `src/components/dev/DevToolbar.tsx` mengatur bahasa, preset font (`data-font`), dan pilihan varian.
- Token global `src/styles/tokens.css` masih berisi palet neutral + palet `baseline`; `@theme inline` di `src/styles/index.css` memetakan token ke utility Tailwind + blok preset font.
- Starlit Witch sudah **mandiri dan bersih**: `index.tsx` merangkai `Navbar`, `Starfield`, 6 section, `Footer`, dengan tokens sendiri di `src/designs/starlit-witch/tokens.css` yang di-scope `[data-variant='starlit-witch']` dan tema gelap `[data-theme='dark']`.
- Infrastruktur lintas-desain yang dipakai Starlit Witch: `Container`, `ThemeToggle`, `SkipLink`, `SkillBadge`, `SkillIcon`, `SocialIcon`, `useLocale`, `localize`, `theme.ts`, helper `lib/*`.
- Komponen yang **hanya** dipakai desain yang akan dihapus: `ExpandableCard` (baseline) → akan mati setelah baseline dihapus (Starlit Witch punya `ExpandableDetails` sendiri).
- Halaman `<main id="main-content">` saat ini disediakan `PreviewPage`; pada mode satu-halaman, `<main>` harus dipindah ke komponen halaman.

### Peta ketergantungan varian yang akan dihapus

| Varian            | File                               | Status            |
| ----------------- | ---------------------------------- | ----------------- |
| baseline          | `src/designs/baseline/**`          | hapus             |
| editorial-minimal | `src/designs/editorial-minimal/**` | hapus             |
| grid-ares         | `src/designs/grid-ares/**`         | hapus             |
| starlit-witch     | `src/designs/starlit-witch/**`     | di-flatten/pindah |

## 3. Keputusan Arsitektur (hasil klarifikasi)

1. **Single-page di `/`** — buang galeri, `/preview`, registry, dan seluruh pondasi variasi.
2. **Hapus DevToolbar total** — pemilih varian tidak relevan, preset font hanya alat eksperimen perbandingan. Toggle bahasa & tema sudah ada di `Navbar`.
3. **Flatten struktur** — pindahkan section & komponen Starlit Witch ke `src/sections` dan `src/components`, hapus folder/abstraksi `src/designs/`.
4. **Buang React Router** — satu halaman tidak butuh routing. `App` langsung merender halaman. (Mengurangi dependensi & menyederhanakan `src/app`.) Deep link tetap aman karena `dist/404.html` adalah salinan `index.html`.

## 4. Struktur Target

```
src/
  main.tsx
  app/
    App.tsx               # <Providers><SkipLink/><PortfolioPage/></Providers>
    providers.tsx         # LocaleProvider
    PortfolioPage.tsx     # mantan StarlitWitchDesign: Navbar + <main> + sections + Footer
    PortfolioPage.test.tsx
  sections/
    Hero.tsx
    Specializations.tsx
    Experience.tsx
    Projects.tsx
    Education.tsx
  components/
    layout/
      Navbar.tsx
      Footer.tsx
      Starfield.tsx       # background dekoratif (ground + canvas/grain + chart band dipindah ke sini)
    ui/
      Container.tsx
      SectionHeading.tsx
      LocaleText.tsx
      Reveal.tsx
      SocialLinks.tsx
      IconLink.tsx
      ZoomableImage.tsx
      SkillBadge.tsx
      ThemeToggle.tsx
      SkipLink.tsx
    portfolio/
      ProjectCard.tsx
      ProjectDetailDialog.tsx
      EntryDetails.tsx
      ExpandableDetails.tsx
      CredentialPanel.tsx
      OrganizationMark.tsx
    icons/
      SkillIcon.tsx
      SocialIcon.tsx
  content/               # tidak berubah
  i18n/                  # tidak berubah (dictionary dibersihkan)
  lib/                   # tidak berubah (locale-wave tetap dipakai LocaleText & Navbar)
  styles/
    index.css            # @theme inline tanpa preset font
    tokens.css           # palet Starlit Witch sebagai :root + [data-theme='dark']
  assets/                # tetap (starlit-witch/*, profile/*, projects/*, dst.)
  test/setup.ts
```

Prinsip tanggung jawab:

- **sections/** = komposisi isi satu bagian halaman (Hero, Projects, dst). Menerima data via `useLocale().content`.
- **components/portfolio/** = komponen fitur yang dipakai section (kartu proyek, dialog, detail expand, dsb).
- **components/ui/** = primitif presentasional umum lintas section (container, heading, badge, lightbox, toggle tema, teks ber-i18n).
- **components/layout/** = kerangka halaman (navbar, footer, background).
- **components/icons/** = kumpulan glyph SVG.
- **app/** = shell aplikasi (provider, halaman, entry). Tidak ada routing.

## 5. Fase Migrasi

### Fase 0 — Simpan dokumen

- Buat `docs/MIGRATION-PLAN.md` berisi rencana ini.

### Fase 1 — Flatten & pindahkan kode Starlit Witch

- Pindahkan file sesuai tabel di bagian 6 (Move).
- Perbarui semua import (`@/designs/starlit-witch/...` → path baru).
- Ganti `index.tsx` Starlit Witch → `src/app/PortfolioPage.tsx` dengan struktur:
  ```tsx
  <div className="relative min-h-dvh bg-bg text-fg">
    <Starfield />                         {/* ground + canvas/grain + chart band */}
    <div className="relative z-10 flex min-h-dvh flex-col">
      <Navbar />
      <main id="main-content">{content.sections.map(...)}</main>
      <Footer profile={content.profile} socials={content.profile.socials} />
    </div>
  </div>
  ```
  - Pindahkan band `sw-chart` dari Starlit Witch `index.tsx` ke dalam `Starfield` agar tanggung jawab background terkumpul di satu komponen.
  - Pastikan hanya **satu** `<main id="main-content">` dan satu `<h1>`.

### Fase 2 — Gabungkan token

- Ganti isi `src/styles/tokens.css`:
  - Palet Starlit Witch (light) menjadi `:root` (bukan `[data-variant='starlit-witch']`).
  - Palet gelap menjadi `[data-theme='dark']`.
  - Semua helper `.sw-*` diubah dari `[data-variant='starlit-witch'] .sw-x` → `.sw-x`.
  - `[data-skill='x']` (skill icon colors) diubah dari `[data-variant='starlit-witch'] [data-skill=...]` → `[data-skill=...]`.
  - Pertahankan `--scrollbar-thumb` / `--scrollbar-track` (dari token lama) agar scrollbar tetap ikut tema.
  - Pertahankan `--font-stack`; tambahkan `--serif-stack` (nilai `--font-serif` lama).
- `src/styles/index.css`:
  - Hapus seluruh blok `html[data-font='...']` (preset font DevToolbar sudah dibuang).
  - Di `@theme inline`, tambahkan `--font-serif: var(--serif-stack)` agar utility `font-serif` benar-benar memakai stack serif Starlit Witch (sebelumnya tidak ter-wire).
  - Hapus `data-variant` dari komentar/dokumentasi.

### Fase 3 — Rombak app shell

- `src/app/router.tsx`, `route-elements.tsx`, `RootLayout.tsx`, `NotFoundPage.tsx`, `GalleryPage.tsx`, `PreviewPage.tsx` → **hapus**.
- `src/app/App.tsx` menjadi:
  ```tsx
  export const App = () => (
    <Providers>
      <SkipLink />
      <PortfolioPage />
    </Providers>
  )
  ```
- `src/designs/` seluruhnya dihapus (registry + 3 desain + sisa starlit-witch).
- Hapus `src/components/dev/DevToolbar.tsx`.
- Hapus `src/components/ui/ExpandableCard.tsx` (tak dipakai lagi) dan `src/components/ui/PageFallback.tsx` (tak ada lazy route/`Suspense` lagi).
- `package.json`: hapus dependensi `react-router-dom`.

### Fase 4 — Bersihkan i18n

- Audit `src/i18n/dictionaries.ts` (ganti **kedua** locale `id` dan `en` bersamaan):
  - **Hapus** key khusus galeri/preview/toolbar lama: `gallery.*`, `preview.loading`, `notFound.*`, `toolbar.label`, `toolbar.language`, `toolbar.variant`, `toolbar.variantPlaceholder`, `toolbar.galleryLink`, `toolbar.font*`, `nav.language`, `app.loading` (jika `PageFallback` dihapus).
  - **Pertahankan** `toolbar.useIndonesian`, `toolbar.useEnglish` (dipakai Navbar untuk aria-label), `toolbar.localeId`/`localeEn` bila masih direferensikan; jika tidak, hapus juga.
  - Ganti nama `baseline.footerNote` → `footer.note`.
  - Pertahankan semua key section (`specializations.*`, `experience.*`, `projects.*`, `education.*`, `social.*`, `hero.socialsLabel`, `ui.*`, `theme.toggle`, `nav.primary`, `a11y.skipToContent`, `app.title`).
- `app.title` di `LocaleProvider` tetap dipakai untuk `document.title`.
- Perbarui `index.html`: `<title>` dan `meta[name=description]` agar tidak lagi menyebut "Design Gallery".

### Fase 5 — Perbarui test

- **Hapus**: `src/designs/**/*.test.*`, `src/designs/registry.test.ts`, `src/app/routes/GalleryPage.test.tsx`, `src/app/routes/PreviewPage.test.tsx`, `src/app/router.test.ts`.
- **Pindahkan & sesuaikan**: `starlit-witch.test.tsx` → `src/app/PortfolioPage.test.tsx` (render `PortfolioPage` dalam `LocaleProvider`). Pertahankan cakupan: satu `h1`, heading section, link navbar, ganti bahasa, dialog proyek + media, Escape menutup preview sebelum dialog, zoom gambar, toggle tema, expand experience.
- **Pertahankan**: `src/content/content.test.ts`, `src/i18n/localize.test.ts`, `src/i18n/locale-storage.test.ts`.

### Fase 6 — Dokumentasi & pembersihan akhir

- Rewrite `README.md`: hapus narasi galeri/preview, jelaskan satu halaman Starlit Witch, perintah tetap sama (DevToolbar sudah tidak ada → hapus catatan `?chrome`).
- Perbarui `AGENTS.md`: repo map (hapus `designs/`, `routes/`, DevToolbar), hapus bagian "Adding a design variant" (11) dan aturan "variant isolation `[data-variant]`", ganti dengan konvensi struktur baru.
- Pastikan tidak ada sisa referensi `data-variant`, `designs/`, `react-router-dom`, `DevToolbar`.

## 6. Daftar File: Pindah / Ubah / Hapus

### Dipindah (Move)

| Dari                                                       | Ke                                                 |
| ---------------------------------------------------------- | -------------------------------------------------- |
| `designs/starlit-witch/sections/Hero.tsx`                  | `src/sections/Hero.tsx`                            |
| `designs/starlit-witch/sections/Specializations.tsx`       | `src/sections/Specializations.tsx`                 |
| `designs/starlit-witch/sections/Experience.tsx`            | `src/sections/Experience.tsx`                      |
| `designs/starlit-witch/sections/Projects.tsx`              | `src/sections/Projects.tsx`                        |
| `designs/starlit-witch/sections/Education.tsx`             | `src/sections/Education.tsx`                       |
| `designs/starlit-witch/sections/Footer.tsx`                | `src/components/layout/Footer.tsx`                 |
| `designs/starlit-witch/components/Navbar.tsx`              | `src/components/layout/Navbar.tsx`                 |
| `designs/starlit-witch/components/Starfield.tsx`           | `src/components/layout/Starfield.tsx`              |
| `designs/starlit-witch/components/ProjectCard.tsx`         | `src/components/portfolio/ProjectCard.tsx`         |
| `designs/starlit-witch/components/ProjectDetailDialog.tsx` | `src/components/portfolio/ProjectDetailDialog.tsx` |
| `designs/starlit-witch/components/EntryDetails.tsx`        | `src/components/portfolio/EntryDetails.tsx`        |
| `designs/starlit-witch/components/ExpandableDetails.tsx`   | `src/components/portfolio/ExpandableDetails.tsx`   |
| `designs/starlit-witch/components/CredentialPanel.tsx`     | `src/components/portfolio/CredentialPanel.tsx`     |
| `designs/starlit-witch/components/OrganizationMark.tsx`    | `src/components/portfolio/OrganizationMark.tsx`    |
| `designs/starlit-witch/components/LocaleText.tsx`          | `src/components/ui/LocaleText.tsx`                 |
| `designs/starlit-witch/components/Reveal.tsx`              | `src/components/ui/Reveal.tsx`                     |
| `designs/starlit-witch/components/SocialLinks.tsx`         | `src/components/ui/SocialLinks.tsx`                |
| `designs/starlit-witch/components/IconLink.tsx`            | `src/components/ui/IconLink.tsx`                   |
| `designs/starlit-witch/components/ZoomableImage.tsx`       | `src/components/ui/ZoomableImage.tsx`              |
| `designs/starlit-witch/components/SectionHeading.tsx`      | `src/components/ui/SectionHeading.tsx`             |
| `designs/starlit-witch/index.tsx`                          | `src/app/PortfolioPage.tsx` (tulis ulang)          |
| `designs/starlit-witch/tokens.css`                         | gabung ke `src/styles/tokens.css`                  |
| `designs/starlit-witch/starlit-witch.test.tsx`             | `src/app/PortfolioPage.test.tsx` (sesuaikan)       |

### Diubah (Edit)

- `src/styles/tokens.css` (gabung palet, hapus scoping `data-variant`)
- `src/styles/index.css` (hapus preset font, tambah mapping `--font-serif`)
- `src/app/App.tsx`
- `src/app/providers.tsx` (tetap, hanya pastikan import)
- `src/i18n/dictionaries.ts`
- `index.html`
- `README.md`
- `AGENTS.md`
- `package.json` (hapus `react-router-dom`)
- Semua file yang dipindah: perbarui import path.

### Dihapus (Delete)

- `src/designs/baseline/**`
- `src/designs/editorial-minimal/**`
- `src/designs/grid-ares/**`
- `src/designs/registry.ts`, `src/designs/registry.test.ts`
- `src/app/router.ts`, `src/app/router.test.ts`
- `src/app/routes/**` (GalleryPage, PreviewPage, NotFoundPage, route-elements, RootLayout + test-nya)
- `src/components/dev/DevToolbar.tsx`
- `src/components/ui/ExpandableCard.tsx`
- `src/components/ui/PageFallback.tsx`

## 7. Penyederhanaan yang Disarankan

1. **Hapus abstraksi varian** (`designs/`, registry, `data-variant`) — satu desain tidak butuh isolasi varian.
2. **Token global tunggal** — buang prefiks `[data-variant='starlit-witch']` dari semua selector; simplifikasi `tokens.css`.
3. **`ExpandableCard` → `ExpandableDetails`** — satu pola disclosure saja (Starlit Witch sudah punya).
4. **Hapus React Router** — satu halaman, kurangi dependensi dan `src/app/routes`.
5. **Konsolidasi background** — pindahkan band `sw-chart` ke `Starfield` agar semua lapisan latar di satu tempat.
6. **Wire `font-serif`** lewat `@theme inline` (perbaiki bug latent: token serif belum terhubung ke utility).
7. **Pertahankan `sw-` prefix** pada kelas CSS Starlit Witch sebagai namespace (mengurangi churn rename); cukup buang `[data-variant]` di depannya.
8. (Opsional) Kumpulkan SVG satu-off (`StarMark`, `Ornament`, `Arrow`, chevron) ke `src/components/icons/Decoration.tsx` bila dirasa menguntungkan; tidak wajib.

## 8. Verifikasi

Otomatis:

```bash
npm run typecheck
npm run lint      # zero warnings
npm run test
npm run build     # tsc -b + vite build + 404.html
```

Manual (`npm run dev`):

- `/` menampilkan portofolio Starlit Witch langsung (tanpa galeri, tanpa toolbar dev).
- Tema terang & gelap via toggle Navbar; bintang + ground tampil benar di mode gelap, grain di mode terang.
- Ganti bahasa ID/EN lewat Navbar (semua teks + aria-label berubah, `<html lang>` sinkron).
- Navbar anchor ke `#experience`, `#projects`, `#education` berfungsi; SkipLink fokus ke `#main-content`.
- Filter proyek, buka dialog detail, geser media, zoom gambar (lightbox), Escape menutup lightbox dulu lalu dialog.
- Kartu experience/education bisa expand (summary + highlight + media/sertifikat).
- Reduced motion: animasi reveal/parallax/starfield nonaktif.
- Cek pada `VITE_BASE_PATH` sub-path (`/<repo>/`) untuk build GitHub Pages.
- Satu `<h1>`, satu `<main id="main-content">`, heading berurutan.

## 9. Risiko & Catatan

- Aset `src/assets/starlit-witch/key-visual.jpg` & `portrait.jpg` adalah artwork key visual resmi yang dipakai sebagai placeholder; tetap dipertahankan di direktori aset.
- `Starfield` membaca `--fg` dan `--gold` dari computed style; setelah token jadi global tetap berfungsi.
- `LocaleProvider` memakai `app.title` untuk `document.title`; jangan hapus key itu.
- Setelah `react-router-dom` dibuang, pastikan tidak ada import tersisa (build akan menangkapnya via typecheck).
