import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `--mode demo` activa la demo sin backend (src/demo). En cualquier otro modo
// la variable vale undefined y el código de la demo se queda fuera del build.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: mode === 'demo' ? { 'import.meta.env.VITE_DEMO': JSON.stringify('true') } : {},
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
}))
