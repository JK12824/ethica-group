import { defineConfig } from 'astro/config';

// Set `site` to the live domain before deploying (used for canonical URLs and social cards).
export default defineConfig({
  site: 'https://ethicagroup.ai',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
