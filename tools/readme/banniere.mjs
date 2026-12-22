// Les images de la bannière du README : six pièces qui s'ouvrent tour à tour.
//   1. blender … -P tools/blender/sequence.py  rend chaque pièce en 30 images
//   2. node tools/readme/banniere.mjs <séquences> <dossier>
//   3. python tools/readme/assembler.py <dossier> docs/readme/banniere.webp 0 93
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const [sequences, sortie] = process.argv.slice(2).map((path) => resolve(path));
const PIECES = [
  ['gpu_rtx5080', 'Carte graphique', 'GeForce RTX 5080', '#a6ff3d'],
  ['cpu_9950x3d', 'Processeur', 'Ryzen 9 9950X3D', '#ff8a57'],
  ['kb_azoth_96', 'Clavier', 'ROG Azoth 96 HE', '#ff6fd2'],
  ['psu_strix_1000p', 'Alimentation', 'ROG Strix 1000P', '#ffe53d'],
  ['mouse_g502x', 'Souris', 'G502 X Plus', '#4db8ff'],
  ['pad_xbox', 'Manette', 'Xbox Wireless', '#4be36b'],
];
// Numéro de l'image, puis sa durée : on ouvre, on regarde, on referme.
const RYTHME = [
  [0, 420],
  ...[2, 4, 7, 10, 13, 16, 19, 22, 25, 27].map((i) => [i, 55]),
  [29, 1100],
  ...[25, 20, 15, 10, 5].map((i) => [i, 50]),
];

mkdirSync(sortie, { recursive: true });
const travail = PIECES.flatMap((piece) => RYTHME.map(([image, ms]) => ({ piece, image, ms })));
writeFileSync(`${sortie}/durees.json`, JSON.stringify(travail.map(({ ms }) => ms)));

const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'msedge' });
const file = travail.map((etape, n) => ({ ...etape, n }));
await Promise.all(
  Array.from({ length: 3 }, async () => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 600 } });
    await page.goto(pathToFileURL(resolve('tools/readme/banniere.html')).href);
    for (let etape; (etape = file.shift());) {
      const [dossier, genre, nom, couleur] = etape.piece;
      const i = String(etape.image).padStart(2, '0');
      await page.evaluate(
        async ({ src, genre, nom, couleur, t }) => {
          document.body.style.setProperty('--c', couleur);
          document.body.style.setProperty('--t', t);
          document.querySelector('.genre').textContent = genre;
          document.querySelector('.nom').textContent = nom;
          const image = document.querySelector('.piece');
          image.src = src;
          await Promise.all([image.decode(), document.fonts.ready]);
        },
        {
          src: pathToFileURL(`${sequences}/${dossier}/${i}.webp`).href,
          genre,
          nom,
          couleur,
          t: etape.image / 29,
        },
      );
      await page.screenshot({
        path: `${sortie}/${String(etape.n).padStart(3, '0')}.png`,
        omitBackground: true,
      });
    }
  }),
);
await browser.close();
