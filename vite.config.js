import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative asset paths, so the build also works from a sub-folder or a desktop/mobile wrapper later.
  base: './',
  build: {
    // Three.js alone is larger than Vite's default 500 kB warning limit.
    chunkSizeWarningLimit: 900,
  },
  // Not Vite's default 4173, which another program may already use.
  preview: { host: '127.0.0.1', port: 4318, strictPort: true },
  test: {
    include: ['tests/unit/**/*.test.js'],
  },
});
