// Écart (en secondes) entre l'appui et l'impact → résultat.
export function judge(offset) {
  const late = Math.abs(offset);
  if (late <= 0.07) return 'parfait';
  if (late <= 0.17) return 'bloque';
  return 'rate';
}
