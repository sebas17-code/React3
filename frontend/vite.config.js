import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/',

  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'pwa-192x192.jpg',
        'pwa-512x512.jpg',
        'horizonte-mark.svg'
      ],

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,webp}'],
        maximumFileSizeToCacheInBytes: 3000000
      },

      manifest: {
        name: 'Horizonte Exquisito',
        short_name: 'Horizonte',
        lang: 'es-CO',
        description: 'Descubre destinos nacionales e internacionales y vive experiencias inolvidables.',

        id: '/',
        scope: '/',
        start_url: '/',

        display: 'standalone',

        theme_color: '#123642',
        background_color: '#F7F5EF',

        icons: [
          {
            src: 'pwa-192x192.jpg',
            sizes: '192x192',
            type: 'image/jpeg',
            purpose: 'any'
          },
          {
            src: 'pwa-512x512.jpg',
            sizes: '512x512',
            type: 'image/jpeg',
            purpose: 'any'
          }
        ]
      }
    })
  ]
})