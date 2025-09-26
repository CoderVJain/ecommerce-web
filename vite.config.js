import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/v1': {
        target: 'https://api.pexels.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/v1/, '/v1'),
      },
    },
  },
})
