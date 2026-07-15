import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      '/auth': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
      '/members': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
      '/events': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
      '/ads': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
      '/gallery': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
      '/contact': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
