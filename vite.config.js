import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base agar build bisa jalan di root domain maupun subfolder
  // (InfinityFree, GitHub Pages, Cloudflare Pages).
  base: './',
  plugins: [react(), tailwindcss()],
})
