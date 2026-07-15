import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// « Pourquoi un AIO 360 ? » — température du 9950X3D à pleine charge selon le
// refroidissement. Barres animées au scroll (même pattern que RamSpeedCompare).
// Valeurs indicatives : un 170 W sature un petit ventirad, un gros ventirad
// rivalise, l'AIO 360 garde la marge la plus confortable.
const COOLERS = [
  {
    id: 'stock',
    label: 'Petit ventirad',
    sub: 'refroidisseur d’entrée de gamme',
    temp: 95,
    note: 'sature → throttling',
    throttles: true,
  },
  {
    id: 'air',
    label: 'Gros ventirad tour',
    sub: 'double tour haut de gamme',
    temp: 89,
    note: 'ça passe, mais juste',
  },
  {
    id: 'aio',
    label: 'AIO 360 mm',
    sub: 'notre ROG Ryuo IV',
    temp: 82,
    note: 'marge confortable et silence',
    isMine: true,
  },
];

const MAX = 100;

export default function CoolingCompare() {
  const reducedMotion = usePrefersReducedMotion();
  const [run, setRun] = useState(
    () => reducedMotion || typeof IntersectionObserver === 'undefined',
  );
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={ref}>
      <div className="flex flex-col gap-4">
        {COOLERS.map((c) => {
          const color = c.throttles ? '#ef4444' : c.isMine ? '#40e0d0' : '#ff8c00';
          return (
            <div key={c.id}>
              <div className="mb-1 flex items-baseline justify-between text-sm">
                <span>
                  <span className={`font-bold ${c.isMine ? 'text-teal-300' : 'text-slate-200'}`}>
                    {c.label}
                  </span>
                  <span className="ml-2 text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                    {c.sub}
                  </span>
                </span>
                <span className="font-display font-black" style={{ color }}>
                  {c.temp} °C
                  {c.throttles && (
                    <span className="ml-1.5 text-[10px] font-bold tracking-wider text-red-400 uppercase">
                      throttle
                    </span>
                  )}
                </span>
              </div>
              <div className="relative h-4 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: run ? `${(c.temp / MAX) * 100}%` : '0%',
                    backgroundColor: color,
                    transition: reducedMotion ? 'none' : 'width 1.1s cubic-bezier(0.16,1,0.3,1)',
                  }}
                />
                {/* Seuil de throttling à 95 °C */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-red-500/70"
                  style={{ left: '95%' }}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                {c.note}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs" style={{ color: 'var(--theme-text-muted)' }}>
        Température du Ryzen 9 9950X3D (170 W) après 30 min de charge maximale — valeurs
        indicatives. La ligne rouge marque les 95 °C où le CPU se bride (throttling).
      </p>
    </div>
  );
}
