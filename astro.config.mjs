// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://cpeele00.github.io',
  base: '/LutheranBaptist',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
