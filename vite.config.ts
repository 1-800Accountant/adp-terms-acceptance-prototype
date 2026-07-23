import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base so the build works both locally and when served from a
  // GitHub Pages project subpath (https://<org>.github.io/<repo>/).
  base: './',
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { port: 5179 },
  preview: { port: 5179 },
})
