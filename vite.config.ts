import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'

import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

import { createSeoHtmlPlugin, normalizeBasePath, normalizeSiteUrl } from './scripts/seo-plugin.ts'

// Displayed at 24px in OrganizationLogo; 96px keeps it sharp on retina screens.
const LOGO_DIRECTIVES = { format: 'webp', quality: '90', h: '96' }
const IMAGE_DIRECTIVES = { format: 'webp', quality: '80' }

/**
 * Skill icon style. `colorful` uses each SVG's own brand colour; `mono` paints
 * every icon with the theme ink through a CSS mask. Surfaced to the app as the
 * `__ICON_STYLE__` global, so switching it here is all it takes — in dev the
 * server restarts, in a build the unused branch is dropped.
 */
const ICON_STYLE: 'colorful' | 'mono' = 'colorful'

/**
 * Hero project showcase visibility. `show` renders the auto-advancing project
 * showcase beside the headline; `hide` collapses the hero to a single column.
 * Surfaced to the app as `__HERO_IMAGE__`.
 */
const HERO_IMAGE: 'show' | 'hide' = 'show'

const basePath = normalizeBasePath(process.env.VITE_BASE_PATH)
const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL, basePath)

export default defineConfig({
  base: basePath,
  define: {
    __ICON_STYLE__: JSON.stringify(ICON_STYLE),
    __HERO_IMAGE__: JSON.stringify(HERO_IMAGE),
  },
  plugins: [
    react(),
    tailwindcss(),
    createSeoHtmlPlugin(siteUrl),
    imagetools({
      // Every raster import becomes WebP without changing the import site.
      defaultDirectives: (url) =>
        new URLSearchParams(
          url.pathname.includes('/assets/logo/') ? LOGO_DIRECTIVES : IMAGE_DIRECTIVES,
        ),
      // The plugin already skips public/**. Animated GIFs are left untouched so
      // they do not turn into a single frame.
      exclude: ['public/**/*', '**/*.gif'],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    env: {
      // The outer shell may set NODE_ENV=production, which would load React's
      // production build and break React.act in tests.
      NODE_ENV: 'test',
    },
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
