import { defineConfig } from 'vite'

// Relative base so the same build works on Vercel (/) and GitHub Pages (/jobhunt-agent-website/).
export default defineConfig({
  base: './',
  build: { outDir: 'dist', assetsInlineLimit: 0, cssMinify: true },
})
