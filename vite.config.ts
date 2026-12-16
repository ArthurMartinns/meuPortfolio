import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import github from './api/github.ts'

function serveActivity(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/github', github)
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'github-activity',
      configureServer: serveActivity,
      configurePreviewServer: serveActivity,
    },
  ],
})
