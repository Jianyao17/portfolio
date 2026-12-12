import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'

import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

const normalizeBasePath = (raw: string | undefined): string => {
  const value = (raw ?? '').trim()
  const trimmed = value.replace(/^\/+/, '').replace(/\/+$/, '')
  return trimmed === '' ? '/' : `/${trimmed}/`
}

// Displayed at 24px in OrganizationLogo; 96px keeps it sharp on retina screens.
const LOGO_DIRECTIVES = { format: 'webp', quality: '90', h: '96' }
const IMAGE_DIRECTIVES = { format: 'webp', quality: '80' }

export default defineConfig({
  base: normalizeBasePath(process.env.VITE_BASE_PATH),
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      // Every raster import becomes WebP without changing the import site.
      defaultDirectives: (url) =>
        new URLSearchParams(
          url.pathname.includes('/assets/logo/') 
            ? LOGO_DIRECTIVES : IMAGE_DIRECTIVES,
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
