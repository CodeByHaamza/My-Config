let cached;

// Vrai si le navigateur sait dessiner en 3D (sinon : images fixes).
export function hasWebGL() {
  if (cached === undefined) {
    try {
      cached = Boolean(document.createElement('canvas').getContext('webgl2'));
    } catch {
      cached = false;
    }
  }
  return cached;
}
