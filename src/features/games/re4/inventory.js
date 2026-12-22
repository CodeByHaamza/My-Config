import { asset } from '@/shared/lib/asset.js';
// La mallette : une grille où chaque pièce prend la place d'un rectangle.
export const COLS = 10;
export const ROWS = 7;

const poster = (name) => asset(`/assets/posters/${name}.webp`);

// L'encombrement respecte l'ordre des vraies tailles, pas l'échelle exacte :
// sinon la carte graphique ne rentrerait dans aucune valise.
export const ITEMS = [
  { id: 'gpu', name: 'RTX 5080', w: 6, h: 2, image: poster('gpu_rtx5080'), price: 1480 },
  { id: 'psu', name: 'ROG Strix 1000P', w: 3, h: 3, image: poster('psu_strix_1000p'), price: 250 },
  { id: 'mobo', name: 'B850 AORUS', w: 4, h: 4, image: poster('mobo_b850_aorus'), price: 240 },
  { id: 'ram', name: 'Trident Z5', w: 3, h: 1, image: poster('ram_trident_z5'), price: 600 },
  { id: 'hdd', name: 'IronWolf 8 To', w: 2, h: 3, image: poster('hdd_ironwolf'), price: 330 },
  { id: 'souris', name: 'G502 X Plus', w: 1, h: 2, image: poster('mouse_g502x'), price: 160 },
  { id: 'manette', name: 'Manette Xbox', w: 3, h: 2, image: poster('pad_xbox'), price: 70 },
  { id: 'cpu', name: 'Ryzen 9 9950X3D', w: 2, h: 2, image: poster('cpu_9950x3d'), price: 700 },
  { id: 'ssd', name: '990 EVO Plus', w: 2, h: 1, image: poster('ssd_990_evo_plus'), price: 320 },
];

export const itemById = (id) => ITEMS.find((item) => item.id === id);

export function footprint(id, turned) {
  const { w, h } = itemById(id);
  return turned ? { w: h, h: w } : { w, h };
}

const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

// `placed` : { [id]: { x, y, turned } }
export function canPlace(placed, id, x, y, turned) {
  const size = footprint(id, turned);
  if (x < 0 || y < 0 || x + size.w > COLS || y + size.h > ROWS) return false;
  return Object.entries(placed).every(
    ([other, at]) =>
      other === id || !overlaps({ x, y, ...size }, { ...at, ...footprint(other, at.turned) }),
  );
}

export function place(placed, id, x, y, turned) {
  return canPlace(placed, id, x, y, turned) ? { ...placed, [id]: { x, y, turned } } : placed;
}

export const isFull = (placed) => ITEMS.every(({ id }) => placed[id]);

export const usedCells = (placed) =>
  Object.keys(placed).reduce((sum, id) => sum + itemById(id).w * itemById(id).h, 0);

// Recherche d'un rangement complet (retour arrière, plus grosses pièces d'abord).
export function solve(placed = {}) {
  const todo = ITEMS.filter(({ id }) => !placed[id]).sort((a, b) => b.w * b.h - a.w * a.h);
  if (!todo.length) return placed;
  const { id, w, h } = todo[0];
  for (const turned of w === h ? [false] : [false, true])
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        if (!canPlace(placed, id, x, y, turned)) continue;
        const result = solve({ ...placed, [id]: { x, y, turned } });
        if (result) return result;
      }
  return null;
}
