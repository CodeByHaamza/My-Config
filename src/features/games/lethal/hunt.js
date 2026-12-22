import { asset } from '@/shared/lib/asset.js';
import { createRandom } from '@/shared/lib/random.js';

// Chasse à la ferraille, à la lampe. Terrain de 16 × 9. La chose n'avance que
// lorsqu'elle n'est pas éclairée.
export const FIELD = { w: 16, h: 9 };
export const BEAM = 2.1;
const TOUCH = 0.6;

const poster = (name) => asset(`/assets/posters/${name}.webp`);
export const SCRAP = [
  { id: 'gpu', name: 'RTX 5080', value: 1480, image: poster('gpu_rtx5080') },
  { id: 'cpu', name: 'Ryzen 9 9950X3D', value: 700, image: poster('cpu_9950x3d') },
  { id: 'ram', name: 'Trident Z5', value: 600, image: poster('ram_trident_z5') },
  { id: 'aio', name: 'Ryuo IV 360', value: 380, image: poster('aio_ryuo4') },
  { id: 'psu', name: 'ROG Strix 1000P', value: 250, image: poster('psu_strix_1000p') },
  { id: 'mobo', name: 'B850 AORUS', value: 240, image: poster('mobo_b850_aorus') },
  { id: 'pad', name: 'Manette', value: 70, image: poster('pad_xbox') },
];

export const quotaFor = (day) => Math.min(3600, 1200 + (day - 1) * 500);

export function newHunt(seed, day = 1) {
  const random = createRandom(seed);
  const items = [];
  for (const scrap of SCRAP) {
    let spot;
    do {
      spot = { x: 1.2 + random() * 13.6, y: 1.2 + random() * 6.6 };
    } while (
      Math.hypot(spot.x - 1, spot.y - 8) < 2.5 ||
      items.some((i) => Math.hypot(i.x - spot.x, i.y - spot.y) < 1.7)
    );
    items.push({ ...scrap, ...spot, taken: false });
  }
  return {
    day,
    items,
    lamp: { x: 1, y: 8 },
    thing: { x: 15, y: 1, speed: 1.5 + day * 0.25, lit: false },
    caught: false,
  };
}

export const loot = ({ items }) => items.reduce((sum, i) => sum + (i.taken ? i.value : 0), 0);

export function stepHunt(hunt, dt) {
  const { lamp, thing } = hunt;
  const d = Math.hypot(lamp.x - thing.x, lamp.y - thing.y);
  // Au centre du faisceau elle se fige ; trop près, il est trop tard.
  thing.lit = d < BEAM && d > TOUCH;
  if (d <= TOUCH) hunt.caught = true;
  if (!thing.lit && !hunt.caught) {
    thing.x += ((lamp.x - thing.x) / d) * thing.speed * dt;
    thing.y += ((lamp.y - thing.y) / d) * thing.speed * dt;
  }
  return hunt;
}

export function grab(hunt) {
  const { lamp } = hunt;
  const item = hunt.items.find((i) => !i.taken && Math.hypot(i.x - lamp.x, i.y - lamp.y) < 1);
  if (item) item.taken = true;
  return item ?? null;
}
