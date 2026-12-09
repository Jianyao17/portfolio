# Portfolio — Design Preview

A small React + TypeScript playground for previewing multiple visual directions of a personal portfolio before
choosing one. It is a static SPA (no SSR), ready for GitHub Pages.

- `/` — gallery of design variants.
- `/preview/<slug>` — a single variant rendered full-page.
- Content is placeholder for now; the final content model will be defined later.

## Stack

- Vite + React 19 + TypeScript (strict), ESM, npm
- Tailwind CSS v4 via `@tailwindcss/vite`, semantic design tokens
- React Router v7 (`createBrowserRouter`, base path aware)
- `motion` for subtle, reduced-motion-aware animation
- Vitest + Testing Library (jsdom smoke tests)
- ESLint (flat config) + Prettier (+ Tailwind class sorting)
- Bilingual UI/content scaffolding: Indonesian (`id`, default) and English (`en`)

Everything works offline after `npm install` — no CDN fonts or remote assets.

## Commands

Requires Node `>=20` (CI uses Node 22).

```bash
npm install        # install dependencies
npm run dev        # dev server, toolbar visible by default
npm run build      # typecheck + production build + 404.html fallback
npm run preview    # serve the production build locally
npm run typecheck  # tsc -b
npm run lint       # eslint, zero warnings allowed
npm run lint:fix
npm run format     # prettier --write
npm run format:check
npm run test       # vitest run
npm run test:watch
```

Dev toolbar behaviour: shown when `import.meta.env.DEV`, or with `?chrome=1`; hidden with `?chrome=0`
(useful for clean screenshots). Locale can be forced with `?lang=id` or `?lang=en`.

## Project map

```
src/
├─ app/                 # shell: providers, router, routes/
├─ components/
│  ├─ dev/              # DevToolbar (locale, variant, gallery)
│  └─ ui/               # Container, SkipLink, PageFallback
├─ content/             # placeholder content model + id/en data
├─ designs/
│  ├─ registry.ts       # single source of truth for variants
│  └─ baseline/         # reference variant (hero, projects, footer)
├─ i18n/                # locales, dictionaries, provider, resolution
├─ lib/cn.ts            # clsx + tailwind-merge
├─ styles/              # tailwind entry + design tokens
├─ test/setup.ts
└─ main.tsx
```

Design tokens live in `src/styles/tokens.css` (`:root` neutral set plus `[data-variant='baseline']` overrides) and
are exposed to Tailwind utilities through `@theme inline` in `src/styles/index.css`, e.g. `--color-bg: var(--bg)`
gives `bg-bg`, `text-fg`, `border-border`, `bg-accent`, `text-accent-fg`, `rounded-base`.

## Adding a design variant

1. Create `src/designs/<slug>/index.tsx` with a named component, composed from small sections.
2. Read data from `useLocale().content` and copy from `t('...')`; never hardcode portfolio data.
3. Optionally add `[data-variant='<slug>']` token overrides in `src/styles/tokens.css`.
4. Register it in `src/designs/registry.ts` (localized name/description/tags + `lazy()` import).
5. Verify `/preview/<slug>` and the gallery card in both locales.
6. Run `npm run typecheck && npm run lint && npm run test && npm run build`.

Variants are siblings: never import one variant from another. See `AGENTS.md` for the full working agreement.

## GitHub Pages deployment

1. Push the repository to GitHub with `main` as the default branch.
2. Go to **Settings → Pages → Source: GitHub Actions**. (No branch selection needed.)
3. Push to `main`, or run the **Deploy to GitHub Pages** workflow manually.

The workflow installs with `npm ci`, builds with `VITE_BASE_PATH` taken from `actions/configure-pages` (auto
detects the repository sub-path) and uploads `dist/` as the Pages artifact.

The base path is never hardcoded: `vite.config.ts` normalises `VITE_BASE_PATH` (default `/`) and
`src/app/router.tsx` derives the router `basename` from `import.meta.env.BASE_URL`. `scripts/postbuild.mjs` copies
`dist/index.html` to `dist/404.html` so deep links like `/preview/baseline` work on static hosting; `public/.nojekyll`
keeps underscore-prefixed assets served.

To try a sub-path build locally:

```bash
# PowerShell
$env:VITE_BASE_PATH="/portfolio/"; npm run build
# bash
VITE_BASE_PATH=/portfolio/ npm run build
```

## Notes

- No SSR/Next.js, no Node APIs in client code.
- No theme switcher; tokens are system-font based and light by default.
- Tests are minimal smoke coverage: registry integrity, gallery links, preview rendering, not-found handling,
  locale resolution, and router base-path normalisation.
