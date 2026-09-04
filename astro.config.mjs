// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['@react-pdf/renderer', 'buffer']
    },
    define: {
      global: 'globalThis'
    }
  },
  server: { port: 4322 },
  integrations: [react()]
});