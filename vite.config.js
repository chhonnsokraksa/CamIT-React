import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages in a repo folder, set base to '/your-repo-name/'
export default defineConfig({
  base: '/',
  plugins: [react()],
})
