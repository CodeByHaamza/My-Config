// La visite animée du README, filmée sur le vrai site, serveur de dev lancé :
//   node tools/readme/visite.mjs http://localhost:5173 <dossier>
//   python tools/readme/assembler.py <dossier> docs/readme/visite.webp 960 86
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const [origin, sortie] = process.argv.slice(2);
mkdirSync(sortie, { recursive: true });

// Chaque scène : une page, et le défilement, en hauteurs d'écran.
const defiler = (de, a, pas) =>
  Array.from({ length: pas }, (_, i) => de + ((a - de) * i) / (pas - 1));
const SCENES = [
  { path: '/', etapes: defiler(0, 3.2, 26) },
  { path: '/composants/gpu', etapes: defiler(0, 2.6, 24) },
  { path: '/composants/watercooling', etapes: defiler(0, 2.4, 20) },
  { path: '/peripheriques/clavier', etapes: defiler(0, 2.4, 20) },
];

const browser = await chromium.launch({
  channel: process.env.CI ? undefined : 'msedge',
  args: ['--enable-gpu', '--ignore-gpu-blocklist'],
});
const durees = await Promise.all(
  SCENES.map(async ({ path, etapes }, s) => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.goto(origin + path, { waitUntil: 'load' });
    await page.waitForTimeout(5000);
    for (const [i, hauteur] of etapes.entries()) {
      await page.evaluate((y) => scrollTo({ top: y * innerHeight, behavior: 'instant' }), hauteur);
      await page.waitForTimeout(220);
      await page.screenshot({ path: `${sortie}/${s}${String(i).padStart(2, '0')}.png` });
    }
    return etapes.map((_, i) => (i === 0 ? 600 : i === etapes.length - 1 ? 900 : 90));
  }),
);
writeFileSync(`${sortie}/durees.json`, JSON.stringify(durees.flat()));
await browser.close();
