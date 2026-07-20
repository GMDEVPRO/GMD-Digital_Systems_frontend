import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      // WebSocket proxy — necessário para SockJS em desenvolvimento
      '/ws': {
        target: 'http://localhost:8088', // realtime-service port
        changeOrigin: true,
        ws: true, // habilitar proxy WebSocket
      },
    },
  },
})
