# Portfolio — Starlit Witch

A personal portfolio built with React + TypeScript. It is a static SPA (no SSR) with a single page: the
**Starlit Witch** design (parchment by day, starfield by night), ready for GitHub Pages.

- One page at `/` — hero, specializations, experience, projects, education, footer.
- Bilingual content and UI: Indonesian (`id`, default) and English (`en`).
- Light and dark themes, shared across the page.

## Stack

- Vite + React 19 + TypeScript (strict), ESM, npm
- Tailwind CSS v4 via `@tailwindcss/vite`, semantic design tokens
- `motion` for subtle, reduced-motion-aware animation
- Vitest + Testing Library (jsdom smoke tests)
- ESLint (flat config) + Prettier (+ Tailwind class sorting)

Everything works offline after `npm install` — no CDN fonts or remote assets.

## Commands

Requires Node `>=20` (CI uses Node 22).

```bash
npm install        # install dependencies
npm run dev        # dev server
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

The language can be forced with `?lang=id` or `?lang=en`.

## Project map

```
src/
├─ app/                 # shell: LocaleProvider, PortfolioPage (page composition)
├─ sections/            # page sections: hero, specializations, experience,
│                       # projects, education
├─ components/
│  ├─ layout/           # Navbar, Footer, Starfield (page background)
│  ├─ portfolio/        # ProjectCard, ProjectDialog, Disclosure,
│  │                    # CredentialPanel, OrganizationMark
│  ├─ ui/               # Container, SectionHeading, LocaleText, RevealOnScroll,
│  │                    # SocialLinks, IconLink, ImagePreview, SkillBadge,
│  │                    # ThemeToggle, SkipLink
│  └─ icons/            # index.tsx — SkillIcon + SocialIcon
├─ assets/              # placeholder images imported by content
├─ content/             # types.ts (model) + index.ts (one bilingual portfolio)
├─ i18n/                # locales (config+storage+context+hook), LocaleProvider,
│                       # dictionaries, localize.ts
├─ lib/
│  ├─ theme.ts          # app-wide light/dark theme store + useTheme hook
│  ├─ cn.ts             # clsx + tailwind-merge
│  ├─ skills.ts         # skill/category id-to-label lookups
│  ├─ format.ts         # locale-aware date-range + place labels
│  ├─ links.ts          # new-tab props + link/social icon helpers
│  ├─ scroll-lock.ts    # nested body-scroll lock for dialogs
│  └─ locale-ripple.ts  # useLocaleRipple + language-switch ripple origin
├─ styles/              # tailwind entry + design tokens
├─ test/setup.ts
└─ main.tsx
```

Design tokens live in `src/styles/tokens.css` (`:root` light palette plus `[data-theme='dark']` overrides) and
are exposed to Tailwind utilities through `@theme inline` in `src/styles/index.css`, e.g. `--color-bg: var(--bg)`
gives `bg-bg`, `text-fg`, `border-border`, `bg-accent`, `text-accent-fg`, `rounded-base`, `font-serif`.

## Theme system

The theme lives in `src/lib/theme.ts`: a module-level `light`/`dark` value, a `useTheme()` hook backed by
`useSyncExternalStore`, and a `toggleTheme()` that writes the choice to `localStorage` (`portfolio.theme`) and
updates `<html data-theme>`. It resolves `localStorage` first, then `prefers-color-scheme`, then light, and only
persists when the visitor toggles, so a system preference is not frozen on first visit. Render the shared
`ThemeToggle` from `src/components/ui/ThemeToggle.tsx`; the palette switches through the `[data-theme='dark']`
token block. The starfield only mounts its animated canvas in dark mode.

## Content model

All portfolio data lives in a single `portfolio` object in `src/content/index.ts`; `src/content/types.ts`
is the source of truth for the shape. Prose is stored as `LocalizedText` (`{ id, en }`); proper nouns and
brand names stay single strings. Images are imported from `src/assets` so Vite handles hashing and the
GitHub Pages base path.

At runtime, `LocaleProvider` runs `localizeContent(portfolio, locale)` from `src/i18n/localize.ts`, so
`useLocale().content` already exposes plain strings for the active language. Components read that resolved
object and must not import `@/content` directly. Tech and project categories are referenced by
`skillIds`/`categoryIds`, never free-form strings.

## GitHub Pages deployment

1. Push the repository to GitHub with `main` as the default branch.
2. Go to **Settings → Pages → Source: GitHub Actions**. (No branch selection needed.)
3. Push a version tag, e.g. `git tag v0.1.0 && git push origin v0.1.0`.

Pages builds and deploys **only for tags matching `v*`**; pushes to `main` (and the old manual dispatch) no
longer publish. Pushing another tag is the way to publish a newer state or re-deploy.

The workflow installs with `npm ci`, builds with `VITE_BASE_PATH` taken from `actions/configure-pages` (auto
detects the repository sub-path) and uploads `dist/` as the Pages artifact.

The base path is never hardcoded: `vite.config.ts` normalises `VITE_BASE_PATH` (default `/`).
`scripts/postbuild.mjs` copies `dist/index.html` to `dist/404.html` so any unknown path still loads the app on
static hosting; `public/.nojekyll` keeps underscore-prefixed assets served.

To try a sub-path build locally:

```bash
# PowerShell
$env:VITE_BASE_PATH="/portfolio/"; npm run build
# bash
VITE_BASE_PATH=/portfolio/ npm run build
```

## Notes

- No SSR/Next.js, no Node APIs in client code.
- Tests are minimal smoke coverage: page rendering (sections, headings), project dialog and image lightbox,
  theme toggle, language switch, content integrity, and locale resolution.
