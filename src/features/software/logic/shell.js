import { UNIVERSES } from '@/shared/siteMap.js';

// Un petit système de fichiers construit depuis le plan du site.
const file = (item) =>
  [item.model, item.spec, item.price, item.pitch].filter(Boolean).join('\n') || item.title;
const folder = (items) =>
  Object.fromEntries(
    items.map((item) => [`${item.id}.txt`, { text: file(item), path: item.path }]),
  );

// « Périphériques » → « peripheriques »
const plain = (title) =>
  title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z]/g, '');

export const ROOT = {
  ...Object.fromEntries(
    UNIVERSES.filter(({ items }) => items).map(({ title, items }) => [plain(title), folder(items)]),
  ),
  'readme.txt': { text: 'Tape « help ». Et essaie « open composants/gpu.txt ».', path: '/' },
};

const isFile = (node) => typeof node?.text === 'string';

export function resolve(cwd, target = '') {
  const parts = target.startsWith('/') || target.startsWith('~') ? [] : [...cwd];
  for (const part of target.replace(/^~/, '').split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  const node = parts.reduce((dir, name) => (isFile(dir) ? undefined : dir?.[name]), ROOT);
  return { parts, node };
}

const HELP = [
  'ls [dossier]     voir ce qu’il y a',
  'cd <dossier>     changer de dossier',
  'cat <fichier>    lire un fichier',
  'open <fichier>   ouvrir la vraie page',
  'neofetch         la machine en résumé',
  'clear            tout effacer',
];

export const FETCH = [
  'hamza@my-config',
  '---------------',
  'OS     Windows 11 et WSL 2',
  'CPU    Ryzen 9 9950X3D, 16 cœurs',
  'GPU    GeForce RTX 5080, 16 Go',
  'RAM    32 Go DDR5 à 6000 MHz',
  'SSD    4 To NVMe et 8 To',
  'Écrans 2 × 27 pouces 4K',
];

// → { out, cwd, clear, open }
export function execute(input, cwd) {
  const [command, arg] = input.trim().split(/\s+/);
  const say = (...out) => ({ out, cwd });
  if (!command) return say();
  if (command === 'help') return say(...HELP);
  if (command === 'clear') return { out: [], cwd, clear: true };
  if (command === 'pwd') return say(`/${cwd.join('/')}`);
  if (command === 'neofetch') return say(...FETCH);
  if (command === 'sudo') return say('Bien essayé.');
  if (!['ls', 'cd', 'cat', 'open'].includes(command))
    return say(`${command} : commande introuvable. Tape « help ».`);

  const { parts, node } = resolve(cwd, arg);
  if (node === undefined) return say(`${command} : « ${arg} » n’existe pas`);
  if (command === 'ls')
    return say(
      isFile(node)
        ? parts.at(-1)
        : Object.entries(node)
            .map(([name, child]) => (isFile(child) ? name : `${name}/`))
            .join('   '),
    );
  if (command === 'cd')
    return isFile(node) ? say('cd : c’est un fichier') : { out: [], cwd: parts };
  if (!isFile(node)) return say(`${command} : c’est un dossier`);
  if (command === 'cat') return say(...node.text.split('\n'));
  return { out: ['Ouverture…'], cwd, open: node.path };
}

// Complète le dernier mot avec Tab.
export function complete(input, cwd) {
  const words = input.split(' ');
  const last = words.pop();
  const cut = last.lastIndexOf('/') + 1;
  const { node } = resolve(cwd, last.slice(0, cut));
  if (!node || isFile(node)) return input;
  const found = Object.keys(node).filter((name) => name.startsWith(last.slice(cut)));
  if (found.length !== 1) return input;
  const tail = isFile(node[found[0]]) ? '' : '/';
  return [...words, last.slice(0, cut) + found[0] + tail].join(' ');
}
