// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Garder en phase avec SITE_URL dans src/config.ts.
  site: 'https://turningpoints-by-yueyin.vercel.app',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
