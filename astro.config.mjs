import { defineConfig } from 'astro/config';

// Static build served by Workers Assets (no Worker).
export default defineConfig({
  output: 'static',
  site: 'https://floreser.rkdlabs.dev',
  build: { format: 'directory', inlineStylesheets: 'never' },
});
