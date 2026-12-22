// Frapper une faiblesse met l'Ombre à terre et donne un
// tour de plus. Rater passe la main. Tout le monde à terre → attaque générale.
export const ELEMENTS = [
  { id: 'feu', name: 'Feu', color: '#ff5a1f' },
  { id: 'glace', name: 'Glace', color: '#5ad1ff' },
  { id: 'foudre', name: 'Foudre', color: '#ffe23d' },
  { id: 'vent', name: 'Vent', color: '#5dff8f' },
];

export const SHADOWS = [
  { id: 'une', name: 'Cible n° 1', scene: 2, weak: 'glace', hint: 'Elle a le sang chaud.' },
  { id: 'deux', name: 'Cible n° 2', scene: 3, weak: 'feu', hint: 'Un cœur de pierre, mais gelé.' },
  { id: 'trois', name: 'Cible n° 3', scene: 4, weak: 'foudre', hint: 'Couverte de métal.' },
];

export const newBattle = () => ({ down: [], mistakes: 0, last: null });

export function strike(battle, shadowId, element) {
  if (battle.down.includes(shadowId)) return battle;
  const hit = SHADOWS.find((s) => s.id === shadowId).weak === element;
  return {
    down: hit ? [...battle.down, shadowId] : battle.down,
    mistakes: battle.mistakes + (hit ? 0 : 1),
    last: { shadowId, hit, turn: (battle.last?.turn ?? 0) + 1 },
  };
}

export const isHoldUp = ({ down }) => down.length === SHADOWS.length;
