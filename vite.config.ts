import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  base: '/money-tracker/',
  server: { allowedHosts: ['.trycloudflare.com', '.ngrok-free.app'] },
  test: { environment: 'jsdom' },
});
