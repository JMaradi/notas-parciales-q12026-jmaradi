/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,                  // permite usar describe, it, expect sin importarlos
    environment: 'jsdom',           // simula un navegador en Node
    setupFiles: './src/setupTests.ts', // archivo de configuración de Testing Library
    coverage: {
      reporter: ['text', 'json', 'html'], // reportes de cobertura
    },
  },
})