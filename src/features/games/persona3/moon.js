// Phase de la Lune à une date donnée (période synodique moyenne, précision
// d'environ une demi-journée : largement assez pour savoir quand craindre un boss).
const SYNODIC = 29.530588853;
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
const DAY = 86400000;

const NAMES = [
  'Nouvelle lune',
  'Premier croissant',
  'Premier quartier',
  'Lune gibbeuse croissante',
  'Pleine lune',
  'Lune gibbeuse décroissante',
  'Dernier quartier',
  'Dernier croissant',
];

export function moonPhase(date) {
  const age = ((((date - NEW_MOON) / DAY) % SYNODIC) + SYNODIC) % SYNODIC;
  const phase = age / SYNODIC; // 0 = nouvelle, 0,5 = pleine
  return {
    age,
    phase,
    light: (1 - Math.cos(phase * 2 * Math.PI)) / 2,
    name: NAMES[Math.round(phase * 8) % 8],
    daysToFull: (SYNODIC * 1.5 - age) % SYNODIC,
  };
}

// Contour de la partie éclairée, dans un disque de rayon r centré en 0.
export function moonPath(phase, r) {
  const waxing = phase < 0.5;
  const k = Math.cos(phase * 2 * Math.PI); // 1 = nouvelle, -1 = pleine
  const outer = waxing ? 1 : 0;
  const inner = k > 0 ? 1 - outer : outer;
  return `M0 ${-r} A${r} ${r} 0 0 ${outer} 0 ${r} A${Math.abs(k) * r} ${r} 0 0 ${inner} 0 ${-r}Z`;
}
