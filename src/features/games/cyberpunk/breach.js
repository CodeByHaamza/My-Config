import { createRandom, pick } from '@/shared/lib/random.js';

// Casse-code : on part de la première
// ligne, puis on alterne colonne et ligne ; chaque case ne sert qu'une fois.
export const CODES = ['1C', '55', 'BD', 'E9', '7A', 'FF'];
export const SIZE = 6;
export const BUFFER = 7;
export const DAEMONS = ['Vider la caisse', 'Couper les caméras', 'Ouvrir le toit'];

export const canPick = ({ axis, line, picks }, row, col) =>
  picks.length < BUFFER &&
  (axis === 'row' ? row === line : col === line) &&
  !picks.some((p) => p.row === row && p.col === col);

export const start = () => ({ axis: 'row', line: 0, picks: [] });

export function choose(state, row, col, grid) {
  if (!canPick(state, row, col)) return state;
  return {
    axis: state.axis === 'row' ? 'col' : 'row',
    line: state.axis === 'row' ? col : row,
    picks: [...state.picks, { row, col, code: grid[row][col] }],
  };
}

export function isUploaded(picks, sequence) {
  const codes = picks.map((p) => p.code);
  return codes.some((_, i) => sequence.every((code, k) => codes[i + k] === code));
}

// Les séquences sont découpées dans un vrai chemin : la grille a toujours au
// moins une solution complète.
export function createGrid(seed) {
  const random = createRandom(seed);
  const grid = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => pick(random, CODES)),
  );
  let state = start();
  while (state.picks.length < BUFFER) {
    const open = Array.from({ length: SIZE }, (_, i) =>
      state.axis === 'row' ? [state.line, i] : [i, state.line],
    ).filter(([r, c]) => canPick(state, r, c));
    const [row, col] = pick(random, open);
    state = choose(state, row, col, grid);
  }
  const path = state.picks.map((p) => p.code);
  return {
    grid,
    solution: state.picks,
    sequences: [path.slice(0, 2), path.slice(2, 5), path.slice(4, 7)],
  };
}
