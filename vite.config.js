import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// در build نهایی مسیر پایه روی نام مخزن گیت‌هاب تنظیم می‌شود؛ dev روی ریشه کار می‌کند.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/termeh-store/' : '/',
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
}))
