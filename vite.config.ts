import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'

import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const normalizeBasePath = (raw: string | undefined): string => {
  const value = (raw ?? '').trim()
  const trimmed = value.replace(/^\/+/, '').replace(/\/+$/, '')
  return trimmed === '' ? '/' : `/${trimmed}/`
}

export default defineConfig({
  base: normalizeBasePath(process.env.VITE_BASE_PATH),
  plugins: [react(), tailwindcss()],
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
