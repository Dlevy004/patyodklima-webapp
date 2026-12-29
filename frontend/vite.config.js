import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { PRERENDERED_ROUTES } from './src/config/prerenderedRoutes.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      // The admin worker has its own file name. The old public worker lived at /sw.js,
      // and that URL is now a kill switch (see public/sw.js).
      filename: 'admin-sw.js',
      scope: '/admin/',
      includeAssets: ['favicon.png'],
      manifest: {
        name: 'Pátyod Klíma Admin',
        short_name: 'PK Admin',
        description: 'Pátyod Klíma adminisztrációs és tartalomkezelő rendszer',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        scope: '/admin/',
        start_url: '/admin/',
        display: 'standalone',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          }
        ]
      },
      workbox: {
        cleanupOutdatedCaches: true,
        // Precache only the hashed JS and CSS files. HTML must never be precached:
        // prerendered HTML points to build-specific files and gets stale after every deploy.
        globPatterns: ['assets/**/*.{js,css}'],
        navigateFallback: null
      }
    })
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes: () => PRERENDERED_ROUTES,
  },
  build: {
    emptyOutDir: true
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js'
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})