// Ce qui reste à traduire : node tools/i18n/liste.mjs [--mots]
import { readFileSync, readdirSync } from 'node:fs';
import { glob } from 'node:fs/promises';
import { findTexts, isWord } from './textes.mjs';
import { MODELS, lookupFor } from './vite.mjs';

export const DICTIONARY = JSON.parse(readFileSync('src/i18n/en.json', 'utf8'));

// Les étiquettes écrites dans les modèles : le JSON en tête de chaque fichier glb.
export function modelLabels() {
  const labels = readdirSync(MODELS).flatMap((name) => {
    const glb = readFileSync(`${MODELS}/${name}`);
    const { nodes } = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)));
    return nodes.map(({ extras }) => extras?.label).filter(Boolean);
  });
  return [...new Set(labels)].sort();
}

export async function sources() {
  const files = [];
  for await (const file of glob('src/**/*.{js,jsx}')) {
    const path = file.replaceAll('\\', '/');
    if (!/test|setup/i.test(path)) files.push(path);
  }
  return files.sort();
}
export async function missing(words = false) {
  const out = {};
  for (const file of await sources()) {
    const lookup = lookupFor(DICTIONARY, file);
    const keys = findTexts(readFileSync(file, 'utf8'), file)
      .filter(({ key, kind }) => (kind !== 'jsx' && isWord(key)) === words)
      .filter(({ key, kind }) => lookup(key, kind) === undefined)
      .map(({ key }) => key);
    if (keys.length) out[file] = [...new Set(keys)];
  }
  const labels = modelLabels().filter((label) => !DICTIONARY[MODELS][label]);
  if (!words && labels.length) out[MODELS] = labels;
  return out;
}
if (process.argv[1]?.endsWith('liste.mjs'))
  console.log(JSON.stringify(await missing(process.argv.includes('--mots')), null, 1));
