import { useLocation } from 'react-router-dom';
import { findPage } from '@/shared/siteMap.js';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';

// Entre deux pages : un volet de lames noires se lève sur le nom de la
// destination, écrit dans sa couleur. 100 % CSS, rejoué grâce à la clé.
export default function PageTransition() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();
  const page = findPage(pathname);
  if (reducedMotion || !page) return null;

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="shutter pointer-events-none fixed inset-0 z-[70] flex"
    >
      {Array.from({ length: 7 }, (_, i) => (
        <i key={i} style={{ animationDelay: `${120 + Math.abs(3 - i) * 45}ms` }} />
      ))}
      <span className="absolute inset-0 flex items-center justify-center">
        <span
          className="shutter-word font-display px-6 text-center text-[clamp(2.5rem,10vw,10rem)] uppercase"
          style={{ color: page.accent ?? 'var(--accent)' }}
        >
          {page.splash ?? page.title}
        </span>
      </span>
    </div>
  );
}
