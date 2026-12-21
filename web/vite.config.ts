import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The roadmap markdown lives one folder up (../roadmap) and is the single
// source of truth, so the dev server must be allowed to read it.
export default defineConfig({
  plugins: [react()],
  server: { fs: { allow: ['..'] } },
})
