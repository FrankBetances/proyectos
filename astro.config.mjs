import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://earlifyhealth.com',
  output: 'static',
  build: {
    format: 'directory'
  },
  vite: {
    build: {
      chunkSizeWarningLimit: 1000
    }
  }
});
