import * as THREE from 'three';

// Ce qui s'affiche sur les deux écrans du bureau, dessiné en direct.
export function makeScreen(width = 1280, height = 720) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { canvas, texture, ctx: canvas.getContext('2d') };
}

const CODE = [
  ['const', ' machine = {'],
  ['  cpu', ': "Ryzen 9 9950X3D",'],
  ['  gpu', ': "GeForce RTX 5080",'],
  ['  ram', ': "32 Go DDR5-6000 CL36",'],
  ['  nvme', ': ["990 EVO Plus", "990 EVO Plus"],'],
  ['  archives', ': "IronWolf 8 To",'],
  ['  silence', ': true,'],
  ['}', ';'],
  ['', ''],
  ['export function', ' allumer(piece) {'],
  ['  await', ' piece.brancher(machine);'],
  ['  return', ' piece.explorer({ en3D: true });'],
  ['}', ''],
  ['', ''],
  ['for', ' (const piece of machine) {'],
  ['  allumer', '(piece);'],
  ['}', ''],
];
const TOTAL = CODE.reduce((n, [a, b]) => n + a.length + b.length + 1, 0);

export function drawCode(ctx, t) {
  const { width: w, height: h } = ctx.canvas;
  ctx.fillStyle = '#0b0f16';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#121824';
  ctx.fillRect(0, 0, w, 44);
  ctx.fillRect(0, 44, 210, h);
  ctx.font = '500 20px "JetBrains Mono Variable", monospace';
  ctx.fillStyle = '#8b98ad';
  ctx.fillText('machine.js', 236, 29);
  [
    'src',
    '  app',
    '  shared',
    '  features',
    '    hardware',
    '    games',
    'tools',
    '  blender',
  ].forEach((name, i) => ctx.fillText(name, 22, 86 + i * 32));
  let left = Math.min(TOTAL, (t * 26) % (TOTAL + 160));
  ctx.font = '500 25px "JetBrains Mono Variable", monospace';
  for (let i = 0; i < CODE.length && left > 0; i++) {
    const [a, b] = CODE[i];
    const y = 92 + i * 35;
    ctx.fillStyle = '#3c4658';
    ctx.fillText(String(i + 1).padStart(2), 232, y);
    const one = a.slice(0, left);
    ctx.fillStyle = '#ff8f5e';
    ctx.fillText(one, 286, y);
    const x = 286 + ctx.measureText(one).width;
    const two = b.slice(0, Math.max(0, left - a.length));
    ctx.fillStyle = '#d8e2f2';
    ctx.fillText(two, x, y);
    left -= a.length + b.length + 1;
    if (left <= 0 && Math.sin(t * 7) > 0) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + ctx.measureText(two).width + 3, y - 21, 13, 27);
    }
  }
}

// Diaporama des jeux : fondu enchaîné et lent zoom.
export function drawGames(ctx, t, images) {
  const { width: w, height: h } = ctx.canvas;
  const HOLD = 4.5;
  const step = Math.floor(t / HOLD);
  const u = (t % HOLD) / HOLD;
  const paint = (image, zoom, alpha) => {
    if (!image?.complete || !image.naturalWidth) return;
    const k = Math.max(w / image.naturalWidth, h / image.naturalHeight) * zoom;
    ctx.globalAlpha = alpha;
    ctx.drawImage(
      image,
      (w - image.naturalWidth * k) * 0.62,
      (h - image.naturalHeight * k) / 2,
      image.naturalWidth * k,
      image.naturalHeight * k,
    );
  };
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  paint(images[step % images.length], 1.02 + u * 0.06, 1);
  paint(images[(step + 1) % images.length], 1.02, Math.max(0, (u - 0.85) / 0.15));
  ctx.globalAlpha = 1;
}
