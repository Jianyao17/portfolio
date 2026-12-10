# Portfolio — Design Preview

A small React + TypeScript playground for previewing multiple visual directions of a personal portfolio before
choosing one. It is a static SPA (no SSR), ready for GitHub Pages.

- `/` — gallery of design variants.
- `/preview/<slug>` — a single variant rendered full-page.
- Portfolio data is typed in `src/content/types.ts` and filled in `src/content/index.ts`.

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
│  └─ ui/               # Container, SkipLink, PageFallback, ExpandableCard, icons
├─ assets/              # placeholder images imported by content
├─ content/             # types.ts (model) + index.ts (one bilingual portfolio)
├─ designs/
│  ├─ registry.ts       # single source of truth for variants
│  └─ baseline/         # reference variant (hero, specializations, experience,
│                       # projects, education, footer)
├─ i18n/                # locales, dictionaries, provider, localize.ts
├─ lib/
│  ├─ theme.ts          # app-wide light/dark theme store + useTheme hook
│  ├─ cn.ts             # clsx + tailwind-merge
│  ├─ skills.ts         # skill/category id-to-label lookups
│  ├─ format-period.ts  # locale-aware date-range labels
│  ├─ format-place.ts   # "city, country" label
│  └─ links.ts          # new-tab props only for http(s) links
├─ styles/              # tailwind entry + design tokens
├─ test/setup.ts
└─ main.tsx
```

Design tokens live in `src/styles/tokens.css` (`:root` neutral set plus `[data-variant='baseline']` overrides) and
are exposed to Tailwind utilities through `@theme inline` in `src/styles/index.css`, e.g. `--color-bg: var(--bg)`
gives `bg-bg`, `text-fg`, `border-border`, `bg-accent`, `text-accent-fg`, `rounded-base`.

## Theme system

The whole theme lives in `src/lib/theme.ts`: a module-level `light`/`dark` value, a `useTheme()` hook backed by
`useSyncExternalStore`, and a `toggleTheme()` that writes the choice to `localStorage` (`portfolio.theme`) and
updates `<html data-theme>`. It resolves `localStorage` first, then `prefers-color-scheme`, then light, and only
persists when the visitor toggles, so a system preference is not frozen on first visit. Variants that support both
themes opt in by scoping token overrides to `[data-theme='light'] [data-variant='<slug>']` or
`[data-theme='dark'] [data-variant='<slug>']`; variants without those overrides simply keep their fixed palette.
Render the shared `ThemeToggle` from `src/components/ui/ThemeToggle.tsx` (pass `className` for the design's own
look) instead of reimplementing state or storage in a variant.

## Content model

All portfolio data lives in a single `portfolio` object in `src/content/index.ts`; `src/content/types.ts`
is the source of truth for the shape. Prose is stored as `LocalizedText` (`{ id, en }`); proper nouns and
brand names stay single strings. Images are imported from `src/assets` so Vite handles hashing and the
GitHub Pages base path.

At runtime, `LocaleProvider` runs `localizeContent(portfolio, locale)` from `src/i18n/localize.ts`, so
`useLocale().content` already exposes plain strings for the active language. Variants read that resolved
object and must not import `@/content` directly. Tech and project categories are referenced by
`skillIds`/`categoryIds`, never free-form strings.

## Adding a design variant

1. Create `src/designs/<slug>/index.tsx` with a named component, composed from small sections.
2. Read data from `useLocale().content` and copy from `t('...')`; never hardcode portfolio data.
3. Optionally add `[data-variant='<slug>']` token overrides in `src/styles/tokens.css`.
4. If it supports both themes, add `[data-theme='light'|'dark'] [data-variant='<slug>']` token blocks and put
   the shared `ThemeToggle` somewhere in the layout; read the theme with `useTheme()` from `src/lib/theme.ts`.
5. Register it in `src/designs/registry.ts` (localized name/description/tags + `lazy()` import).
6. Verify `/preview/<slug>` and the gallery card in both locales, in both themes if applicable.
7. Run `npm run typecheck && npm run lint && npm run test && npm run build`.

Variants are siblings: never import one variant from another. See `AGENTS.md` for the full working agreement.

## GitHub Pages deployment

1. Push the repository to GitHub with `main` as the default branch.
2. Go to **Settings → Pages → Source: GitHub Actions**. (No branch selection needed.)
3. Push a version tag, e.g. `git tag v0.1.0 && git push origin v0.1.0`.

Pages builds and deploys **only for tags matching `v*`**; pushes to `main` (and the old manual dispatch) no
longer publish. Pushing another tag is the way to publish a newer state or re-deploy.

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
- Theme support is opt-in per variant: `editorial-minimal` and `starlit-witch` use the shared provider and
  `ThemeToggle`; `baseline` and `grid-ares` stay on fixed palettes.
- Tests are minimal smoke coverage: registry integrity, gallery links, preview rendering, not-found handling,
  locale resolution, and router base-path normalisation.
