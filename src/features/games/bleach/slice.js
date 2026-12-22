// Coupe un rectangle w × h par la droite (a, b) : deux polygones, et la normale
// le long de laquelle les moitiés s'écartent.
export function sliceRect(w, h, a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const normal = [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
  const side = (p) => (p[0] - a[0]) * normal[0] + (p[1] - a[1]) * normal[1];
  const corners = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const halves = [[], []];
  corners.forEach((p, i) => {
    const q = corners[(i + 1) % 4];
    const dp = side(p);
    const dq = side(q);
    if (dp >= 0) halves[0].push(p);
    if (dp <= 0) halves[1].push(p);
    if (dp * dq < 0) {
      const t = dp / (dp - dq);
      const cut = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      halves[0].push(cut);
      halves[1].push(cut);
    }
  });
  return { halves, normal };
}

export const area = (polygon) =>
  Math.abs(
    polygon.reduce((sum, [x, y], i) => {
      const [nx, ny] = polygon[(i + 1) % polygon.length];
      return sum + x * ny - nx * y;
    }, 0),
  ) / 2;

export const toClipPath = (polygon) =>
  `polygon(${polygon.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;
