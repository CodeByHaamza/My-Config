// Budget de poids, compressé : le build échoue si le site grossit sans raison.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const kb = (bytes) => Math.round(bytes / 1024);
const gz = (file) => gzipSync(readFileSync(file)).length;
// Ce que la première page télécharge, dans une langue.
const firstLoad = (page) =>
  [...readFileSync(page, 'utf8').matchAll(/(?:src|href)="[^"]*?(assets\/[^"]+\.(?:js|css))"/g)]
    .map(([, file]) => gz(`dist/${file}`))
    .reduce((sum, size) => sum + size, 0);
const chunks = readdirSync('dist/assets').filter((f) => f.endsWith('.js'));
const models = readdirSync('dist/assets/models');

const checks = [
  ['Premier chargement (JS et CSS)', firstLoad('dist/index.html'), 150],
  ['Premier chargement en anglais', firstLoad('dist/en/index.html'), 150],
  ['Plus gros morceau JS', Math.max(...chunks.map((f) => gz(`dist/assets/${f}`))), 260],
  [
    'Plus gros modèle 3D',
    Math.max(...models.map((f) => statSync(`dist/assets/models/${f}`).size)),
    350,
  ],
];
let over = false;
for (const [name, bytes, limit] of checks) {
  const ok = kb(bytes) <= limit;
  over ||= !ok;
  console.log(`${ok ? 'ok ' : 'TROP'} ${name} : ${kb(bytes)} Ko (limite ${limit} Ko)`);
}
if (over) process.exit(1);
