import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// IMPORTANT: `base` must match your GitHub repository name, e.g. '/my-repo-name/'.
// It is the path GitHub Pages serves the site from.
export default defineConfig({
  base: '/MovieWatchlist/',
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    css: false,
  },
});
