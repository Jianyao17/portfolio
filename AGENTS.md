# AGENTS.md

Practical guide for coding agents working in this repository. Keep it short, keep it boring, keep the checks green.

## 1. Project purpose

This repo is a **personal portfolio** built as a pure static SPA (no SSR, no server). It renders one page at `/`
using the **Starlit Witch** design: hero, specializations, experience, projects, education, and footer, with a
light parchment palette and a dark starfield theme.

All portfolio data is **placeholder content** for now; the final content model will be defined later.

## 2. Commands

```bash
npm install        # install (offline after this)
npm run dev        # local dev server
npm run build      # tsc -b + vite build + 404.html fallback
npm run preview    # serve the production build
npm run typecheck  # tsc -b
npm run lint       # eslint, zero warnings allowed
npm run format     # prettier --write
npm run format:check
npm run test       # vitest run
npm run test:watch
```

Icon style is a build-time switch: `ICON_STYLE` in `vite.config.ts` decides whether skill icons use their
brand colours (`colorful`, default) or the theme ink (`mono`). In dev the server restarts on the edit; in a
build Vite inlines it as the `__ICON_STYLE__` global and drops the unused branch.

**Rule: before handoff, `typecheck`, `lint`, `test`, and `build` must all pass.** Do not silence errors by adding
`any`, disabling lint rules, or stubbing tests.

## 3. Repository map

| Path                           | Responsibility                                                                                                                                                                               |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main.tsx`                 | DOM entry; mounts `<App />` in StrictMode.                                                                                                                                                   |
| `src/app/App.tsx`              | App shell: `LocaleProvider` + skip link + `<PortfolioPage />`.                                                                                                                               |
| `src/app/PortfolioPage.tsx`    | Page composition: Navbar, `<main id="main-content">`, sections, Footer.                                                                                                                      |
| `src/sections/`                | Page sections: Hero, Specializations, Experience, Projects, Education.                                                                                                                       |
| `src/components/layout/`       | Navbar, Footer, and Starfield (page background).                                                                                                                                             |
| `src/components/portfolio/`    | Feature components used by sections (cards, `ProjectDialog`, `Disclosure`, `CredentialPanel`, `OrganizationLogo`).                                                                           |
| `src/components/ui/`           | Shared primitives (`Container`, `SectionHeading`, `LocaleText`, `RevealOnScroll`, `SkillBadge`, `ThemeToggle`, `SkipLink`, `ImagePreview`, `SocialLinks`, `IconLink`).                       |
| `src/components/icons/`        | Shared icons: `SkillIcon` maps each key to its own SVG asset (colour follows `ICON_STYLE`); `SocialIcon` keeps inline `currentColor` glyphs.                                                 |
| `src/assets/`                  | Assets imported by the UI: `img/` (profile, hero), `img/cert/` (certificates), `img/project/` (project shots), `logo/` (organization logos), `icon/` (skill icons), `svg/` (design artwork). |
| `src/content/`                 | `types.ts` (content model) + `index.ts` (one bilingual `portfolio` object).                                                                                                                  |
| `src/i18n/`                    | `locales.ts` (config/storage/context/hook), `LocaleProvider`, dictionaries, and `localize.ts`.                                                                                               |
| `src/lib/theme.ts`             | App-wide light/dark theme store and `useTheme()` hook.                                                                                                                                       |
| `src/lib/cn.ts`                | `clsx` + `tailwind-merge` class helper.                                                                                                                                                      |
| `src/lib/skills.ts`            | Id-to-label lookups for skills and project categories.                                                                                                                                       |
| `src/lib/format.ts`            | Locale-aware `YYYY-MM` range and place formatting.                                                                                                                                           |
| `src/lib/locale-ripple.ts`     | `useLocaleRipple` + the language-switch ripple origin store.                                                                                                                                 |
| `src/styles/`                  | Tailwind entry (`index.css`) and design tokens (`tokens.css`).                                                                                                                               |
| `src/test/setup.ts`            | jest-dom, cleanup, jsdom polyfills.                                                                                                                                                          |
| `scripts/postbuild.mjs`        | Copies `dist/index.html` to `dist/404.html`.                                                                                                                                                 |
| `.github/workflows/deploy.yml` | GitHub Pages build + deploy.                                                                                                                                                                 |

## 4. React best practices

- Small, single-purpose components with **named exports** (default exports only where a tool requires them).
- Type props with a local `type`; keep them `readonly`. Prefer composition (children, slots) over boolean props.
- Colocate state with the component that owns it. **Derive** values instead of syncing them in effects.
- Effects are only for external systems (DOM, storage, subscriptions). No state updates just to mirror props.
- Do not add `useMemo`/`useCallback` preemptively; only for measured costs or context stability.
- Stable keys from data (`id`), never array indexes for reorderable lists.
- Lazy-load heavy, below-the-fold components (`lazy()` + `<Suspense>` with a real fallback) only when measured.
- Handle empty states explicitly — no blank screens.
- Use controlled inputs for form state.
- Respect the rules of hooks; do not suppress the lint rule.

## 5. TypeScript rules

- `strict` is on, `noUncheckedIndexedAccess` is on, and `any` is forbidden (`@typescript-eslint/no-explicit-any`).
- Use `type` aliases for props and data; `interface` only when declaration merging is genuinely required.
- Model UI state with discriminated unions instead of parallel booleans.
- Mark props/arrays as `readonly` where mutation is not intended.
- Do not use type assertions to silence errors; narrow with guards (`isLocale`) instead.
- No non-null assertions (`!`) to bypass checks — handle `undefined`.

## 6. Styling rules

- Tailwind utilities only. No CSS-in-JS, no extra global CSS unless there is no utility equivalent.
- Use **semantic tokens only**: `bg-bg`, `text-fg`, `text-muted`, `bg-surface`, `border-border`, `bg-accent`,
  `text-accent-fg`, `rounded-base`. Never raw hex/rgb in components.
- Tokens live in `src/styles/tokens.css`; map them to utilities with `@theme inline` in `src/styles/index.css`.
- Raster images are imported normally (`import cover from '@/assets/img/project/cover.jpg'`). `vite-imagetools`
  converts every raster import to WebP on demand (quality 80; `src/assets/logo/**` uses quality 90 at 96px
  height). Never add generated copies or absolute paths; keep per-file overrides (`?quality=90`) rare and
  justified.
- Skill icons are **self-contained SVG assets** in `src/assets/icon/<key>.svg`, imported into the
  `SKILL_ICONS` map in `src/components/icons/index.tsx`. Each file carries its own brand colour, so the default
  (`colorful`) mode needs no CSS token and `SkillIcon` renders an `<img>`. In `mono` mode the same files are used
  as CSS alpha masks painted with `currentColor`, so the icon follows the ink of its container (`text-*` on the
  parent decides the colour). The mode is the `ICON_STYLE` constant in `vite.config.ts`; there is no second file
  set. Add a new icon by dropping in the file and the typed import — the `Record<SkillIconKey, string>` makes a
  missing file a compile error. Brand marks come from Simple Icons (CC0) and thesvg; generic glyphs live in the
  same folder. No icon pack.
- Light is the default palette on `:root`; dark is a single `[data-theme='dark']` token block.
- Theme choice is app-wide: use `useTheme()` from `src/lib/theme.ts` and the shared `ThemeToggle` (styling via
  `className`). Never add per-section theme state, storage keys, or duplicate toggle logic.
- System font stack only. No font packages or CDN assets.
- Prefer flex/grid spacing utilities over magic pixel values.

## 7. i18n rules

- Every user-facing string goes through dictionaries (`src/i18n/dictionaries.ts`). No hardcoded copy in
  components, including `aria-label`s and `alt` text.
- Supported locales: `id` (default) and `en`. Update **both** dictionaries in the same change.
- Read content through `useLocale().content`; never hardcode portfolio data in a component.
- Locale resolution order: `?lang=` → `localStorage` → default. Keep `<html lang>` in sync.
- Use `t('key')` for UI strings; keys are typed, so a missing key is a compile error.

### Content model rules

- All portfolio data lives in one `portfolio` object in `src/content/index.ts`; `src/content/types.ts` is
  the source of truth for the model.
- Prose is `LocalizedText` (`{ id, en }`); proper nouns and brand names stay single strings.
- IDs are stable, ASCII kebab-case, and never translated or reused.
- Tech and categories are referenced by `skillIds` / `categoryIds` into the catalogs — never free-form
  tech strings.
- Images are imported from `src/assets` (`import cover from '@/assets/...'`), never string paths, so Vite
  applies hashing and the GitHub Pages base path.
- Components read `useLocale().content`, which is already resolved to strings via `localize.ts`. Components must
  never import `@/content` directly.
- `content.sections` owns section order and visibility; the page renders in that order unless it deliberately
  reorders. Project type filters are OR inside the facet and only offer categories that are in use.
- The integrity test in `src/content/content.test.ts` must stay green: unique ids, valid references, used
  categories, complete images, and valid dates.

## 8. Accessibility and motion

- Semantic landmarks (`header`/`main`/`footer`/`nav`), exactly **one `h1`** per page, logical heading order.
- `PortfolioPage` provides `<main id="main-content">`; sections render inside it, not another `main`.
- The skip link targets `#main-content`; keep it the first focusable element.
- Label every control (`label`, `aria-label`, `aria-pressed` for toggles).
- Focus must stay visible — the global `:focus-visible` ring comes from tokens; do not remove outlines.
- Check token contrast whenever you change colors.
- Motion: import from `motion/react`, respect `useReducedMotion()`, and animate only opacity/transform.
- No scroll-jacking, autoplay, or heavy effects.

## 9. Testing rules

- Test behavior and rendered output, not implementation details.
- Maintain minimal smoke coverage: page rendering (sections + headings), project dialog and image lightbox,
  theme toggle, language switch, and content integrity.
- Use Testing Library queries by role/label; avoid test ids unless there is no alternative.
- Keep tests deterministic and headless-safe on Windows; no network, no fake timers unless necessary.
- If a test fails, fix the code — do not weaken or delete the assertion.

## 10. Git conventions

- Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- Small, focused commits; one logical change per commit.
- Never commit `node_modules/`, `dist/`, `.env*` (except `.env.example`), or secrets.
- Do not create worktrees or branches unless explicitly asked.

## 11. Adding a section

1. Create a component in `src/sections/` composed from small pieces; reuse `Container`, `SectionHeading`,
   `Reveal`, and `LocaleText`.
2. Consume data via `useLocale().content` and strings via `t()`; never import `@/content` directly.
3. Register the new id in `SectionId` (`src/content/types.ts`), add it to `content.sections` in
   `src/content/index.ts`, then map it in `PortfolioPage`.
4. Keep feature components in `src/components/portfolio/` and general primitives in `src/components/ui/`.
5. Verify both locales and both themes.
6. Run `typecheck`, `lint`, `test`, and `build`.

### Do not

- Do not add UI frameworks, icon packs, state managers, data-fetching libs, or CSS-in-JS.
- Do not copy icon files from arbitrary sites: brand marks come from Simple Icons (CC0) and keep their
  official shape and colour; anything else is authored locally.
- Do not change `src/content/` when only changing presentation — content and presentation stay separate.
- Do not introduce new global CSS or raw colors when a token/utility will do.
- Do not create worktrees or branches unless the task asks for it.

## 12. GitHub Pages constraints

- Static hosting only: no Node APIs, no server routes, no runtime secrets.
- `base` comes from `VITE_BASE_PATH` (normalised to exactly one leading/trailing slash). CI injects it from
  `actions/configure-pages`; never hardcode a repo name.
- Deep links rely on `dist/404.html`, produced by `scripts/postbuild.mjs` as a copy of `index.html`.
- `public/.nojekyll` must exist so assets starting with `_` are served.
- Any unknown path loads `/` through `dist/404.html`; test both `/` and `/<repo>/` base paths when touching assets or URLs.
