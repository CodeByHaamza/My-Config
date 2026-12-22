// Le plan du site, lu depuis Node avec les mêmes réglages que Vite.
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const { module } = await runnerImport('/src/shared/siteMap.js', {
  configFile: false,
  resolve: { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } },
});

export const PAGES = module.UNIVERSES.flatMap((u) => [u, ...(u.items ?? [])]);
export const slug = (path) => path.slice(1).replaceAll('/', '-') || 'accueil';
