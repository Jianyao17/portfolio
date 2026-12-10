# AGENTS.md

Practical guide for coding agents working in this repository. Keep it short, keep it boring, keep the checks green.

## 1. Project purpose

This repo is a lightweight **design playground** for a personal portfolio. It is a pure static SPA (no SSR, no
server) that renders:

- `/` — a neutral gallery of design variants.
- `/preview/:variant` — one registered variant rendered full-page with the shared content and tokens.

All portfolio data is **placeholder content** for now; the final content model will be defined later. The point
of this base is to make adding and comparing visual variants cheap.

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

**Rule: before handoff, `typecheck`, `lint`, `test`, and `build` must all pass.** Do not silence errors by adding
`any`, disabling lint rules, or stubbing tests.

## 3. Repository map

| Path                                | Responsibility                                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `src/main.tsx`                      | DOM entry; mounts `<App />` in StrictMode.                                                              |
| `src/app/App.tsx`                   | Provider shell around `RouterProvider`.                                                                 |
| `src/app/providers.tsx`             | Composes app-wide providers (locale).                                                                   |
| `src/app/router.tsx`                | `createBrowserRouter` + base-path normalisation.                                                        |
| `src/app/routes/`                   | Page components (gallery, preview, not-found) and lazy route wrappers.                                  |
| `src/components/dev/DevToolbar.tsx` | Dev-only locale/variant/gallery controls.                                                               |
| `src/components/icons/`             | Shared icons (`SkillIcon`, `SocialIcon`) as filled `currentColor` glyphs.                               |
| `src/components/ui/`                | Shared primitives (`Container`, `SkillBadge`, `SkipLink`, `PageFallback`, `ExpandableCard`, `ThemeToggle`). |
| `src/assets/`                       | Placeholder images imported by content (profile, projects, experience, education).                      |
| `src/content/`                      | `types.ts` (content model) + `index.ts` (one bilingual `portfolio` object).                             |
| `src/designs/registry.ts`           | Single source of truth for variants (lazy components).                                                  |
| `src/designs/baseline/`             | Reference variant composed of section components.                                                       |
| `src/i18n/`                         | Locales, dictionaries, provider/hook, storage, and `localize.ts`.                                       |
| `src/lib/theme.ts`                  | App-wide light/dark theme store and `useTheme()` hook.                                                  |
| `src/lib/cn.ts`                     | `clsx` + `tailwind-merge` class helper.                                                                 |
| `src/lib/skills.ts`                 | Id-to-label lookups for skills and project categories.                                                  |
| `src/lib/format-period.ts`          | Locale-aware `YYYY-MM` range formatting ("Agu 2025 – Sekarang").                                        |
| `src/styles/`                       | Tailwind entry (`index.css`) and design tokens (`tokens.css`).                                          |
| `src/test/setup.ts`                 | jest-dom, cleanup, jsdom polyfills.                                                                     |
| `scripts/postbuild.mjs`             | Copies `dist/index.html` to `dist/404.html`.                                                            |
| `.github/workflows/deploy.yml`      | GitHub Pages build + deploy.                                                                            |

## 4. React best practices

- Small, single-purpose components with **named exports** (default exports only where a tool requires them).
- Type props with a local `type`; keep them `readonly`. Prefer composition (children, slots) over boolean props.
- Colocate state with the component that owns it. **Derive** values instead of syncing them in effects.
- Effects are only for external systems (DOM, storage, subscriptions). No state updates just to mirror props.
- Do not add `useMemo`/`useCallback` preemptively; only for measured costs or context stability.
- Stable keys from data (`id`, `slug`), never array indexes for reorderable lists.
- Lazy-load at route/variant boundaries (`lazy()` + `<Suspense>` with a real fallback).
- Handle loading, empty, and error/not-found states explicitly — no blank screens.
- Use controlled inputs for form state.
- Respect the rules of hooks; do not suppress the lint rule.

## 5. TypeScript rules

- `strict` is on, `noUncheckedIndexedAccess` is on, and `any` is forbidden (`@typescript-eslint/no-explicit-any`).
- Use `type` aliases for props and data; `interface` only when declaration merging is genuinely required.
- Model UI state with discriminated unions instead of parallel booleans.
- Mark props/arrays as `readonly` where mutation is not intended.
- Do not use type assertions to silence errors; narrow with guards (`isLocale`, `getDesignVariant`) instead.
- No non-null assertions (`!`) to bypass checks — handle `undefined`.

## 6. Styling rules

- Tailwind utilities only. No CSS-in-JS, no extra global CSS unless there is no utility equivalent.
- Use **semantic tokens only**: `bg-bg`, `text-fg`, `text-muted`, `bg-surface`, `border-border`, `bg-accent`,
  `text-accent-fg`, `rounded-base`. Never raw hex/rgb in components.
- Tokens live in `src/styles/tokens.css`; map them to utilities with `@theme inline` in `src/styles/index.css`.
- Variant isolation is scoped by `[data-variant='<slug>']`; a variant must not restyle another variant.
- Theme choice is app-wide: use `useTheme()` from `src/lib/theme.ts` and the shared `ThemeToggle` (styling via
  `className`). Never add per-variant theme state, storage keys, or duplicate toggle logic. Opt in with
  `[data-theme='light'|'dark'] [data-variant='<slug>']` token blocks; other variants keep a fixed palette.
- System font stack only. No font packages or CDN assets.
- Prefer flex/grid spacing utilities over magic pixel values.

## 7. i18n rules

- Every user-facing string goes through dictionaries (`src/i18n/dictionaries.ts`). No hardcoded copy in
  components, including `aria-label`s and `alt` text.
- Supported locales: `id` (default) and `en`. Update **both** dictionaries in the same change.
- Read content through `useLocale().content`; never hardcode portfolio data in a variant.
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
- Variants read `useLocale().content`, which is already resolved to strings via `localize.ts`. Variants must
  never import `@/content` directly.
- `content.sections` owns section order and visibility; variants render in that order unless they deliberately
  reorder. Project type filters are OR inside the facet and only offer categories that are in use.
- The integrity test in `src/content/content.test.ts` must stay green: unique ids, valid references, used
  categories, complete images, and valid dates.

## 8. Accessibility and motion

- Semantic landmarks (`header`/`main`/`footer`/`nav`), exactly **one `h1`** per page, logical heading order.
- The preview shell provides `<main id="main-content">`; variants render sections inside it, not another `main`.
- The skip link targets `#main-content`; keep it the first focusable element.
- Label every control (`label`, `aria-label`, `aria-pressed` for toggles).
- Focus must stay visible — the global `:focus-visible` ring comes from tokens; do not remove outlines.
- Check token contrast whenever you change colors.
- Motion: import from `motion/react`, respect `useReducedMotion()`, and animate only opacity/transform.
- No scroll-jacking, autoplay, or heavy effects.

## 9. Testing rules

- Test behavior and rendered output, not implementation details.
- Maintain minimal smoke coverage: registry integrity, gallery links, preview rendering, not-found states.
- Use Testing Library queries by role/label; avoid test ids unless there is no alternative.
- Keep tests deterministic and headless-safe on Windows; no network, no fake timers unless necessary.
- If a test fails, fix the code — do not weaken or delete the assertion.

## 10. Git conventions

- Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- Small, focused commits; one logical change per commit.
- Never commit `node_modules/`, `dist/`, `.env*` (except `.env.example`), or secrets.
- Do not create worktrees or branches unless explicitly asked.

## 11. Adding a design variant

1. Create `src/designs/<slug>/index.tsx` exporting a named component (e.g. `EditorialDesign`).
2. Compose it from small sections in `src/designs/<slug>/sections/`.
3. Consume data via `useLocale().content` and strings via `t()`.
4. Add tokens for the variant under `[data-variant='<slug>']` in `src/styles/tokens.css` if it needs its own look.
5. If it supports both themes, add `[data-theme='light'|'dark'] [data-variant='<slug>']` token blocks and render
   the shared `ThemeToggle`; read the current theme with `useTheme()` from `src/lib/theme.ts`.
6. Register it in `src/designs/registry.ts` with slug, localized name/description/tags, and a `lazy()` import.
7. Verify `/preview/<slug>`, the gallery card, the toolbar selector, unknown-slug fallback, both locales, and both
   themes where applicable.
8. Run `typecheck`, `lint`, `test`, and `build`.

### Do not

- Do not add UI frameworks, icon packs, state managers, data-fetching libs, or CSS-in-JS.
- Do not import one variant from another; variants are siblings, not dependencies.
- Do not change `src/content/` when only changing a design — content and presentation stay separate.
- Do not introduce new global CSS or raw colors when a token/utility will do.
- Do not create worktrees or branches unless the task asks for it.

## 12. GitHub Pages constraints

- Static hosting only: no Node APIs, no server routes, no runtime secrets.
- `base` comes from `VITE_BASE_PATH` (normalised to exactly one leading/trailing slash). CI injects it from
  `actions/configure-pages`; never hardcode a repo name.
- Deep links rely on `dist/404.html`, produced by `scripts/postbuild.mjs` as a copy of `index.html`.
- `public/.nojekyll` must exist so assets starting with `_` are served.
- Router `basename` derives from `import.meta.env.BASE_URL`; test both `/` and `/<repo>/` when touching routing.
