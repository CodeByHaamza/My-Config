// Pixels parcourus quand la main avance de `cm`.
export const travel = (dpi, cm = 1) => Math.round((dpi / 2.54) * cm);

// Curseur logarithmique : autant de place pour 400→800 que pour 12 800→25 600.
const MIN = 100;
const MAX = 25600;
export const fromSlider = (u) => {
  const raw = MIN * (MAX / MIN) ** u;
  const step = raw < 1000 ? 50 : raw < 5000 ? 100 : 400;
  return Math.min(MAX, Math.max(MIN, Math.round(raw / step) * step));
};
