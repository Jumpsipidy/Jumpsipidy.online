import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jumpsipidy.online',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
