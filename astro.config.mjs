import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ferrocad.github.io',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
