export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);

// Rampe douce : 0 avant `a`, 1 après `b`.
export const ramp = (x, a, b) => smooth(clamp01((x - a) / (b - a)));

// Plateau : monte entre a et b, tient, redescend entre c et d.
export const plateau = (x, a, b, c, d) => ramp(x, a, b) * (1 - ramp(x, c, d));

// Amortissement indépendant du nombre d'images par seconde.
export const damp = (from, to, speed, dt) => lerp(from, to, 1 - Math.exp(-speed * dt));

// Interpole une liste de plans de caméra [{ at, ...valeurs }] à l'instant p.
export function sampleShots(shots, p) {
  if (p <= shots[0].at) return shots[0];
  const last = shots[shots.length - 1];
  if (p >= last.at) return last;
  const i = shots.findIndex((shot) => shot.at > p);
  const [a, b] = [shots[i - 1], shots[i]];
  const t = smooth((p - a.at) / (b.at - a.at));
  const out = { at: p };
  for (const key of Object.keys(b)) if (key !== 'at') out[key] = lerp(a[key] ?? 0, b[key] ?? 0, t);
  return out;
}

// Décalage d'éclatement d'une pièce : `order` (0 à 1) la fait partir plus tard.
export const stagger = (e, order, spread = 0.45) =>
  smooth(clamp01(e * (1 + spread) - order * spread));
