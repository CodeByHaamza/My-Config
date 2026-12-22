// Note d'un cercle tracé à main levée, de 0 à 100 : régularité du rayon, tour
// complet, et départ rejoint par l'arrivée.
export function scoreCircle(points) {
  if (points.length < 12) return null;
  const n = points.length;
  const cx = points.reduce((s, p) => s + p[0], 0) / n;
  const cy = points.reduce((s, p) => s + p[1], 0) / n;
  const radii = points.map(([x, y]) => Math.hypot(x - cx, y - cy));
  const r = radii.reduce((s, v) => s + v, 0) / n;
  if (r < 20) return null;
  const spread = Math.sqrt(radii.reduce((s, v) => s + (v - r) ** 2, 0) / n) / r;
  let turn = 0;
  for (let i = 1; i < n; i++) {
    const a = Math.atan2(points[i][1] - cy, points[i][0] - cx);
    const b = Math.atan2(points[i - 1][1] - cy, points[i - 1][0] - cx);
    turn += Math.atan2(Math.sin(a - b), Math.cos(a - b));
  }
  const closed = Math.min(1, Math.abs(turn) / (Math.PI * 2));
  const gap = Math.hypot(points[0][0] - points[n - 1][0], points[0][1] - points[n - 1][1]) / r;
  const score = 100 * Math.max(0, 1 - spread * 3.2) * closed ** 2 * Math.max(0, 1 - gap * 0.35);
  return { score: Math.round(score), cx, cy, r };
}
