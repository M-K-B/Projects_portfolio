import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const cloudflare = mode === 'cloudflare'
  return {
    base: cloudflare ? '/' : '/Projects_portfolio/',
    build: { outDir: cloudflare ? 'dist-cloudflare' : 'dist' },
    plugins: [react()],
  }
})