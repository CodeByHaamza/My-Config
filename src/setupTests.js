import { vi } from 'vitest';
import '@testing-library/jest-dom/vitest';

// jsdom n'a pas de WebGL : on fait comme si, et chaque test remplace sa scène 3D.
vi.mock('@/shared/three/webgl.js', () => ({ hasWebGL: () => true }));
vi.mock('@/features/hardware/scenes/BuildStage.jsx', () => ({ default: () => null }));

// jsdom n'implémente ni matchMedia (useIsMobile, usePrefersReducedMotion)
// ni ResizeObserver (Recharts ResponsiveContainer) : stubs minimaux.
if (typeof window !== 'undefined') {
  if (!window.matchMedia) {
    window.matchMedia = (query) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    });
  }
  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  if (!window.ResizeObserver) {
    window.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
}
