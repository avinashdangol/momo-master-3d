import { defineConfig } from '@playwright/test';

// Uses the Microsoft Edge that ships with Windows, so no extra browser download is needed.
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 90_000,
  fullyParallel: true,
  // Each page needs its own share of memory and graphics. On a PC with plenty of both, try --workers=3.
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4318',
    channel: 'msedge',
    trace: 'off',
    // Goes straight to the start screen. The intro has a test of its own.
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview',
    url: 'http://127.0.0.1:4318',
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
