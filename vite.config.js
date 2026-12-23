import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { langue } from './tools/i18n/vite.mjs';

// `--mode en` compile le site en anglais (tools/i18n).
export default defineConfig(({ mode }) => ({
  // GitHub Pages sert le site sous /My-Config/ ; Docker et le dev, à la racine.
  base: process.env.BASE_PATH ?? '/',
  plugins: [langue(mode), react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  optimizeDeps: { entries: ['index.html'] },
  // three.js pèse 240 Ko compressé et n'est chargé que par les pages 3D ;
  // tools/budget.mjs surveille les vraies limites.
  build: { chunkSizeWarningLimit: 1000 },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{js,jsx}'],
    setupFiles: './src/setupTests.js',
    globals: true,
  },
}));
