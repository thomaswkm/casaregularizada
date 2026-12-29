import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:8787';

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/d1.test.mjs',
  use: { baseURL, reducedMotion: 'reduce' },
  webServer: {
    command: 'wrangler dev --local --port 8787',
    url: baseURL,
  },
  projects: [
    { name: 'movil', use: { viewport: { width: 390, height: 844 } } },
    { name: 'escritorio', use: { viewport: { width: 1440, height: 900 } } },
  ],
});
