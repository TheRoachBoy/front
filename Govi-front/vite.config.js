import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    host: '0.0.0.0', // <--- this allows access from other devices (like your phone)
    port: 5173,       // or any port you want
    strictPort: true  // optional: prevents Vite from changing the port if it's busy
  }
})
