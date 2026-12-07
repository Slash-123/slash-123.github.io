import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@tailwindcss/vite';

const site = process.env.SITE_URL || undefined;

export default defineConfig({
  output: 'static',
  site,
  integrations: [react()],
  vite: { plugins: [tailwind()] },
});
