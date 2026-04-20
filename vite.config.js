import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Needed for GitHub Pages (project pages).
  // Repo name: M04-Raect
  base: '/M04-Raect/',
  plugins: [react()],
})
