// Aperçus de partage : une capture 1200 × 630 de chaque page, sauf les jeux qui
// utilisent l'image officielle de leur éditeur. À relancer après un changement
// visuel, serveur de dev lancé : npm run og -- http://localhost:5173
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { pagesOf, slug } from './pages.mjs';

const origin = process.argv[2] ?? 'http://localhost:5173';
const todo = (await pagesOf('fr')).filter((page) => !page.hero);
mkdirSync('public/og', { recursive: true });

const browser = await chromium.launch({
  channel: process.env.CI ? undefined : 'msedge',
  args: ['--enable-gpu', '--ignore-gpu-blocklist'],
});
await Promise.all(
  Array.from({ length: 3 }, async () => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    for (let next; (next = todo.shift());) {
      await page.goto(origin + next.path, { waitUntil: 'load' });
      await page.waitForTimeout(5000);
      await page.screenshot({
        path: `public/og/${slug(next.path)}.jpg`,
        type: 'jpeg',
        quality: 82,
      });
    }
  }),
);
await browser.close();
