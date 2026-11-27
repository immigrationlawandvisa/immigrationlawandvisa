import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.immigrationlawandvisa.com',
  // bios.html etc. so Netlify serves /bios with no trailing slash, as before
  build: { format: 'file' },
  trailingSlash: 'never',
});
