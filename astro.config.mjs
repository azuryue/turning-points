// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO : remplacer par le domaine définitif (garder en phase avec SITE_URL dans src/config.ts).
  site: 'https://turningpoints.example',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
