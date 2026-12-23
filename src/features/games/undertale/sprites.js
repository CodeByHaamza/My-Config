// Dessins faits ici, au pixel, en blanc sur noir.
const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];

export function heart(ctx, x, y, unit, color = '#ff2020') {
  ctx.fillStyle = color;
  HEART.forEach((row, j) =>
    [...row].forEach((c, i) => {
      if (c === '#')
        ctx.fillRect(
          Math.round(x + (i - 3.5) * unit),
          Math.round(y + (j - 3) * unit),
          Math.ceil(unit),
          Math.ceil(unit),
        );
    }),
  );
}

// Le ventilateur, sur une toile de 64 × 72 affichée en gros pixels.
export function fan(ctx, { angle, acts, hurt, end }) {
  ctx.clearRect(0, 0, 64, 72);
  const put = (x, y, w = 1, h = 1) => ctx.fillRect(Math.round(x), Math.round(y), w, h);
  ctx.fillStyle = hurt ? '#ff2020' : '#fff';
  const broken = end === 'casse';
  // La grille, et ses rayons.
  for (let a = 0; a < 6.283; a += 0.025) {
    put(32 + Math.cos(a) * 28, 30 + Math.sin(a) * 28, 2, 2);
    if (Math.floor(a * 14) % 3) put(32 + Math.cos(a) * 21, 30 + Math.sin(a) * 21);
  }
  // Quatre pales ; l'une se tord quand on frappe.
  for (let blade = 0; blade < 4; blade++) {
    if (broken && blade === 2) continue;
    for (let r = 9; r < 24; r += 0.5) {
      const bend = angle + (blade * Math.PI) / 2 + r * 0.045;
      for (let w = -0.26; w < 0.26; w += 0.04)
        put(32 + Math.cos(bend + w) * r, 30 + Math.sin(bend + w) * r);
    }
  }
  // Le moyeu porte le visage.
  ctx.fillStyle = '#000';
  for (let y = -10; y <= 10; y++) {
    const half = Math.floor(Math.sqrt(110 - y * y));
    put(32 - half, 30 + y, half * 2, 1);
  }
  ctx.fillStyle = '#fff';
  const calm = acts.length;
  if (broken) {
    for (const x of [26, 36])
      for (let i = 0; i < 4; i++) [put(x + i, 26 + i), put(x + 3 - i, 26 + i)];
  } else if (calm === 3) {
    for (const x of [25, 35]) [put(x, 28), put(x + 1, 27, 3), put(x + 4, 28)];
  } else {
    for (const x of [26, 35]) put(x, 26, 3, 5);
    // Les sourcils se détendent à chaque geste gentil.
    for (let i = 0; i < 5; i++) {
      put(24 + i, 22 + (i * (2 - calm)) / 2);
      put(39 - i, 22 + (i * (2 - calm)) / 2);
    }
  }
  if (calm >= 2 && !broken) [put(28, 35), put(29, 36, 6), put(35, 35)];
  else [put(28, 36), put(29, 35, 6), put(35, 36)];
  // Le pied.
  put(29, 60, 6, 6);
  put(18, 66, 28, 4);
  // La poussière, tant qu'on ne l'a pas enlevée.
  if (!acts.includes('depoussierer'))
    for (let i = 0; i < 26; i++) put((i * 29) % 60, 4 + ((i * 17) % 54), 1 + (i % 2), 1);
}
