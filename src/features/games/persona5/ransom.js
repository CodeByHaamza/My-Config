import { createRandom, pick, seedFrom } from '@/shared/lib/random.js';

// Lettres découpées dans des journaux : chaque caractère tire une police, un
// papier et un angle. Le même texte donne toujours la même carte.
const FONTS = [
  "'Anton', sans-serif",
  "'Archivo Variable', sans-serif",
  "Georgia, 'Times New Roman', serif",
  "'Special Elite', monospace",
  "'Barlow Condensed', sans-serif",
];
const PAPERS = [
  { background: '#ffffff', color: '#0b0b0b' },
  { background: '#0b0b0b', color: '#ffffff' },
  { background: '#0b0b0b', color: '#ff1f2d' },
  { background: '#e9dfc8', color: '#0b0b0b' },
  { background: 'transparent', color: '#ffffff' },
];

export function cutLetters(text) {
  const random = createRandom(seedFrom(text));
  let previous = null;
  return [...text].map((char) => {
    if (char === ' ') return { char, space: true };
    let paper = pick(random, PAPERS);
    if (paper === previous) paper = PAPERS[(PAPERS.indexOf(paper) + 1) % PAPERS.length];
    previous = paper;
    const j = () => Math.round(random() * 9);
    return {
      char: random() < 0.62 ? char.toUpperCase() : char.toLowerCase(),
      ...paper,
      fontFamily: pick(random, FONTS),
      rotate: Math.round((random() - 0.5) * 18),
      size: Math.round((0.86 + random() * 0.38) * 100) / 100,
      clip: `polygon(${j()}% ${j()}%, ${100 - j()}% ${j()}%, ${100 - j()}% ${100 - j()}%, ${j()}% ${100 - j()}%)`,
    };
  });
}

export const VICES = [
  {
    name: 'orgueil',
    threat: 'Tu te crois au-dessus de tout le monde, et tu as oublié ceux qui t’ont porté.',
  },
  {
    name: 'avarice',
    threat: 'Tu entasses ce que tu prends aux autres, et tu appelles ça du mérite.',
  },
  {
    name: 'paresse',
    threat: 'Tu remets tout à demain, et tu laisses les autres payer pour aujourd’hui.',
  },
  { name: 'colère', threat: 'Tu cries pour que personne n’entende que tu as peur.' },
  {
    name: 'gourmandise',
    threat: 'Tu dévores tout ce qui passe, sans jamais demander à qui c’était.',
  },
  {
    name: 'envie',
    threat: 'Tu voles chez les autres ce que tu n’as pas eu le courage de construire.',
  },
];
