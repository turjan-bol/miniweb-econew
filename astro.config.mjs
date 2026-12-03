import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://economia-uagrm.vercel.app',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
});
