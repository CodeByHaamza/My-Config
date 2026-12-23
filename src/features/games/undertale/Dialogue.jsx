import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';

// Une phrase tapée lettre par lettre. Les lecteurs d'écran la reçoivent entière.
export default function Dialogue({ text, className = '' }) {
  const still = usePrefersReducedMotion();
  const [typed, setTyped] = useState({ text, n: 0 });
  const n = still ? text.length : typed.text === text ? typed.n : 0;

  useEffect(() => {
    if (still) return undefined;
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setTyped({ text, n: i });
      if (i >= text.length) clearInterval(timer);
    }, 26);
    return () => clearInterval(timer);
  }, [text, still]);

  return (
    <div className={className}>
      <p className="sr-only" aria-live="polite">
        {text}
      </p>
      <p aria-hidden="true" className="relative">
        <span className="invisible">* {text}</span>
        <span className="absolute inset-0">* {text.slice(0, n)}</span>
      </p>
    </div>
  );
}
