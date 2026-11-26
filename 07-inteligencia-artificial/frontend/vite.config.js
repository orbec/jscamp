import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // 🛠️ Esto obliga a Vite a usar una ÚNICA instancia de React para todo el monorrepo
    dedupe: ['react', 'react-dom']
  }
})
