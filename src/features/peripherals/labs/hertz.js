// Fréquence réelle de l'écran du visiteur : médiane des écarts entre images.
export function estimateHz(deltas) {
  if (deltas.length < 20) return null;
  const sorted = [...deltas].sort((a, b) => a - b);
  return Math.round(1000 / sorted[Math.floor(sorted.length / 2)]);
}

// Position affichée par un écran à `hz` images par seconde à l'instant `t` : il
// garde la dernière image dessinée jusqu'à la suivante.
export const held = (t, hz) => Math.floor(t * hz + 1e-6) / hz;
