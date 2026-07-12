import { useEffect } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion.js';

// Pose deux variables CSS globales (--parallax-x / --parallax-y, ~ -0.5..0.5)
// suivant la position de la souris, pour animer en douceur les halos du fond.
// Désactivé si prefers-reduced-motion. rAF-throttlé, ne re-rend pas React.
export function useMouseParallax() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const root = document.documentElement;
    let frame = 0;

    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        root.style.setProperty('--parallax-x', x.toFixed(3));
        root.style.setProperty('--parallax-y', y.toFixed(3));
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      root.style.removeProperty('--parallax-x');
      root.style.removeProperty('--parallax-y');
    };
  }, [reducedMotion]);
}
