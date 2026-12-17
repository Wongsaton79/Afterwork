import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const base = process.env.NODE_ENV === 'production' ? '/Afterwork/' : '/';

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'icon.svg',
        'apple-touch-icon.png',
        'apple-touch-icon-front.png',
        'apple-touch-icon-back.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'pwa-front-192x192.png',
        'pwa-front-512x512.png',
        'pwa-front-maskable-512x512.png',
        'pwa-back-192x192.png',
        'pwa-back-512x512.png',
        'pwa-back-maskable-512x512.png',
        'manifest-front.json',
        'manifest-back.json',
      ],
      manifest: {
        id: base,
        name: 'AFTERWORK - Restaurant POS',
        short_name: 'AFTERWORK',
        description: 'ระบบจัดการร้านอาหาร POS หน้าร้าน จอครัว KDS และบัญชีรายรับ-รายจ่ายแบบเรียลไทม์',
        theme_color: '#f97316',
        background_color: '#f8fafc',
        display: 'standalone',
        start_url: base,
        scope: base,
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        shortcuts: [
          {
            name: 'ฝั่งหน้าร้าน (POS)',
            short_name: 'หน้าร้าน',
            description: 'เปิดระบบรับออเดอร์หน้าร้านและ QR ลูกค้า',
            url: `${base}?app=front`,
            icons: [{ src: 'pwa-front-192x192.png', sizes: '192x192', type: 'image/png' }],
          },
          {
            name: 'ฝั่งหลังร้าน (ครัว & บัญชี)',
            short_name: 'หลังร้าน',
            description: 'เปิดจอครัว KDS และจัดการบัญชีรายรับ-รายจ่าย',
            url: `${base}?app=back`,
            icons: [{ src: 'pwa-back-192x192.png', sizes: '192x192', type: 'image/png' }],
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,json}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
  },
});
