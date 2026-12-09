// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // PENDIENTE: dominio de producción (ej. 'https://tudominio.com'). Activa canonical y URL completa de la imagen al compartir.
  site: 'https://simplicitysoftware.site',
  vite: {
    plugins: [tailwindcss()],
  },
  server: { port: 4322 },
  integrations: [react()]
});
