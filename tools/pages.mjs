// Le plan du site, lu depuis Node avec les mêmes réglages que Vite.
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import { langue } from './i18n/vite.mjs';

export async function pagesOf(lang) {
  const { module } = await runnerImport('/src/shared/siteMap.js', {
    configFile: false,
    plugins: [langue(lang)],
    resolve: { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } },
  });
  return module.UNIVERSES.flatMap((u) => [u, ...(u.items ?? [])]);
}

export const slug = (path) => path.slice(1).replaceAll('/', '-') || 'accueil';
