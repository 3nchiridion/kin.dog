import { defineConfig } from 'astro/config';

// kin.dog: a single static page. No adapter, no server code.
export default defineConfig({
  site: 'https://kin.dog',
  output: 'static',
});
