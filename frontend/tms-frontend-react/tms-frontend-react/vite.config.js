import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev proxy to avoid CORS: the browser calls http://localhost:5173/api/*
// Vite forwards to your Gateway http://localhost:8080/*
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
