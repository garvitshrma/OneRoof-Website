import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const page = (p) => fileURLToPath(new URL(p, import.meta.url))

// Three real pages, so /docs and /changelog work as normal links on Vercel
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        docs: page('./docs/index.html'),
        changelog: page('./changelog/index.html')
      }
    }
  }
})
