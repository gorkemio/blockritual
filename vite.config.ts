/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const buildMode = process.env.BUILD_MODE || "";
const base = buildMode === "games" ? "/games/blockritual/" : "/";

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      manifest: {
        name: "Block Ritual",
        short_name: "Block Ritual",
        description: "A serene, strategic endless block puzzle game. Complete rows or columns to clear space and build your high score.",
        theme_color: "#0f0f11",
        background_color: "#0f0f11",
        display: "standalone",
        start_url: base,
        scope: base,
        categories: ["games", "puzzle", "entertainment"],
        icons: [
          {
            src: "icon-192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "icon-512.png",
            sizes: "512x512",
            type: "image/png"
          },
          {
            src: "icon-192-maskable.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable"
          },
          {
            src: "icon-512-maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [/^\/games\/(?!blockritual)/]
      }
    })
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
  },
})
