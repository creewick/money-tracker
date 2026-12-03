import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages: https://creewick.github.io/money-tracker/
  base: '/money-tracker/',
  // туннели для открытия dev-сервера из Telegram (нужен HTTPS)
  server: { allowedHosts: ['.trycloudflare.com', '.ngrok-free.app'] },
});
