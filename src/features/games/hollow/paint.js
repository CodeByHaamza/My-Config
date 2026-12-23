import { COLS, ROWS, cellOf, keyOf } from './cave.js';

export const TILE = 48;
export const WIDTH = COLS * TILE;
export const HEIGHT = ROWS * TILE;
export const center = (key) => cellOf(key).map((v) => (v + 0.5) * TILE);

// Les couloirs d'un ensemble de cases, en un seul tracé.
function trace(ctx, cells) {
  ctx.beginPath();
  for (const key of cells) {
    const [x, y] = cellOf(key);
    const [cx, cy] = center(key);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 0.01, cy);
    for (const [dx, dy] of [
      [1, 0],
      [0, 1],
    ])
      if (cells.has(keyOf(x + dx, y + dy))) {
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + dx * TILE, cy + dy * TILE);
      }
  }
}

function corridors(ctx, cells, width, color) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  trace(ctx, cells);
  ctx.stroke();
}

// La grotte entière, peinte une fois ; la lampe n'en montre qu'un rond.
export function paintCave(open) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  const haze = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  haze.addColorStop(0, '#5f8fd0');
  haze.addColorStop(0.5, '#3f63b8');
  haze.addColorStop(1, '#6a55b5');
  ctx.fillStyle = '#0b1022';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  corridors(ctx, open, TILE * 0.98, '#1c2a55');
  corridors(ctx, open, TILE * 0.82, haze);
  // Des fougères et des pierres sur les bords, toujours les mêmes.
  for (const key of open) {
    const [cx, cy] = center(key);
    const n = (key * 7919) % 11;
    if (n > 6) continue;
    const side = n % 2 ? 1 : -1;
    ctx.strokeStyle = '#16234a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(cx + side * 6, cy + TILE * 0.42);
      ctx.quadraticCurveTo(cx + side * 6 + i * 4, cy + 8, cx + side * 6 + i * 8, cy + 9 + i * i);
    }
    ctx.stroke();
  }
  return canvas;
}

function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function bench(ctx, [x, y], color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 17, y + 8);
  ctx.lineTo(x + 17, y + 8);
  ctx.moveTo(x - 12, y + 8);
  ctx.lineTo(x - 14, y + 19);
  ctx.moveTo(x + 12, y + 8);
  ctx.lineTo(x + 14, y + 19);
  ctx.moveTo(x - 17, y - 4);
  ctx.quadraticCurveTo(x, y - 11, x + 17, y - 4);
  ctx.stroke();
}

// `at` : position lissée de la lampe. `lit` : calque de travail.
export function paint(ctx, lit, rock, cave, [px, py], time) {
  ctx.fillStyle = '#04060d';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  if (cave.drawn.size) {
    corridors(ctx, cave.drawn, TILE * 0.66, 'rgb(205 220 255 / 0.62)');
    corridors(ctx, cave.drawn, TILE * 0.66 - 5, '#0a1022');
  }
  const radius = TILE * (3.7 + Math.sin(time * 1.7) * 0.07);
  lit.globalCompositeOperation = 'copy';
  const light = lit.createRadialGradient(px, py, TILE * 0.4, px, py, radius);
  light.addColorStop(0, '#000');
  light.addColorStop(0.55, 'rgb(0 0 0 / 0.75)');
  light.addColorStop(1, 'transparent');
  lit.fillStyle = light;
  lit.fillRect(0, 0, WIDTH, HEIGHT);
  lit.globalCompositeOperation = 'source-in';
  lit.drawImage(rock, 0, 0);
  ctx.drawImage(lit.canvas, 0, 0);

  const near = ([x, y]) => Math.max(0, 1 - Math.hypot(x - px, y - py) / radius);
  for (const key of cave.benches) {
    const spot = center(key);
    const a = Math.max(near(spot) * 1.6, cave.drawn.has(key) ? 0.75 : 0);
    if (a > 0) bench(ctx, spot, `rgb(240 246 255 / ${Math.min(1, a)})`);
  }
  for (const key of cave.lights) {
    if (cave.taken.includes(key)) continue;
    const [x, y] = center(key);
    // Une lueur se devine toujours un peu, même dans le noir.
    const beat = 0.5 + 0.5 * Math.sin(time * 2.4 + key);
    const a = Math.min(1, 0.24 + near([x, y]) + (cave.drawn.has(key) ? 0.4 : 0));
    glow(ctx, x, y, 26 + beat * 10, `rgb(140 240 255 / ${a * 0.8})`);
    ctx.fillStyle = `rgb(235 255 255 / ${a})`;
    ctx.beginPath();
    ctx.arc(x, y - beat * 4, 5, 0, 7);
    ctx.fill();
  }
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4 + time * 0.12;
    const r = ((i * 37 + time * 9) % 100) / 100;
    const x = px + Math.cos(a) * r * radius;
    const y = py + Math.sin(a) * r * radius - r * 14;
    ctx.fillStyle = `rgb(220 235 255 / ${0.5 * (1 - r)})`;
    ctx.fillRect(x, y, 2.4, 2.4);
  }
  glow(ctx, px, py, 44, 'rgb(255 244 214 / 0.9)');
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(px, py, 7, 0, 7);
  ctx.fill();
}
