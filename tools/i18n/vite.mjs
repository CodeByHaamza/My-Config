// Compile le site en anglais (vite --mode en) : chaque texte du code est remplacé par
// sa traduction. En français, il n'y a rien à faire.
import { readFileSync } from 'node:fs';
import { isWord, translate } from './textes.mjs';

const DICTIONARY = new URL('../../src/i18n/en.json', import.meta.url);

export const MODELS = 'public/assets/models';

// La traduction propre à un fichier passe avant la traduction commune. Un mot
// seul dans le code est presque toujours un identifiant : pour être traduit, il
// doit l'être dans son propre fichier.
export function lookupFor(dictionary, file) {
  return (key, kind) =>
    dictionary[file]?.[key] ?? (kind !== 'jsx' && isWord(key) ? undefined : dictionary['*'][key]);
}

export function langue(lang) {
  const dictionary = JSON.parse(readFileSync(DICTIONARY, 'utf8'));
  // Les étiquettes des pièces sont écrites dans les modèles 3D : le site anglais
  // embarque leur traduction, le site français une liste vide.
  const labels = {
    name: 'etiquettes',
    resolveId: (id) => (id === 'virtual:etiquettes' ? `\0${id}` : null),
    load: (id) =>
      id === '\0virtual:etiquettes'
        ? `export default ${JSON.stringify(lang === 'en' ? dictionary[MODELS] : {})}`
        : null,
  };
  if (lang !== 'en') return labels;
  const texts = {
    name: 'langue',
    enforce: 'pre',
    transform(code, id) {
      const file = id.replaceAll('\\', '/').match(/\/(src\/[^?]+\.jsx?)(\?|$)/)?.[1];
      if (!file || id.includes('?raw') || id.includes('/node_modules/')) return null;
      return { code: translate(code, file, lookupFor(dictionary, file)), map: null };
    },
    transformIndexHtml: (html) => html.replace('<html lang="fr">', '<html lang="en">'),
  };
  return [labels, texts];
}
