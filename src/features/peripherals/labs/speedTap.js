// Direction finale quand gauche et droite sont enfoncées ensemble.
// `order` : touches tenues, de la plus ancienne à la plus récente.
export function resolveDirection(order, speedTap) {
  if (order.length === 0) return 0;
  if (order.length === 1) return order[0] === 'left' ? -1 : 1;
  if (!speedTap) return 0; // les deux s'annulent, comme sur un clavier classique
  return order[order.length - 1] === 'left' ? -1 : 1;
}
