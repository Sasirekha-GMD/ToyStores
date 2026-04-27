import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@admin':  path.resolve(__dirname, 'src/admin'),
      '@seller': path.resolve(__dirname, 'src/seller'),
      '@user':   path.resolve(__dirname, 'src/user'),
      '@shared': path.resolve(__dirname, 'src/shared'),
      '@src':    path.resolve(__dirname, 'src'),
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api':      { target: 'http://localhost:5000', changeOrigin: true },
      '/uploads':  { target: 'http://localhost:5000', changeOrigin: true }
    }
  }
})
