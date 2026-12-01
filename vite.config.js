import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';
import path from 'node:path';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/landing-keepsake-vite/' : '/',

  plugins: [
    vituum({
      pages: {
        dir: './src/pages',
        root: './src',
        normalizeBasePath: true,
      },
    }),
    pug({ root: './src' }),
  ],

  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
}));
