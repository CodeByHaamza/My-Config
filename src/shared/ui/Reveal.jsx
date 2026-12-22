import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';

// Apparition au scroll : le contenu monte en fondu quand il entre dans le
// viewport (IntersectionObserver, une seule fois). `delay` (ms) permet de
// décaler les éléments d'une même grille pour un effet cascade.
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  // Sans animation (préférence utilisateur ou IntersectionObserver absent),
  // le contenu est visible d'emblée — pas besoin d'observer quoi que ce soit.
  const skipAnimation = reducedMotion || typeof IntersectionObserver === 'undefined';
  const visible = revealed || skipAnimation;

  useEffect(() => {
    if (skipAnimation) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [skipAnimation]);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
