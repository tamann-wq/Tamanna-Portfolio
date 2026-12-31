import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Vercel serves the site from the domain root, GitHub Pages from /Tamanna-Portfolio/.
  base: process.env.VERCEL ? '/' : '/Tamanna-Portfolio/',
  plugins: [react(), tailwindcss()],
})
