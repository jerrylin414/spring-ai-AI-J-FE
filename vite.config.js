import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://121.199.53.0:8088',
        // target: 'http://localhost:8088',
        changeOrigin: true,
      },
    },
  },
})
