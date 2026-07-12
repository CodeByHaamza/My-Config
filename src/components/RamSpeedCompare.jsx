import { useEffect, useRef, useState } from 'react';
import { ramSpeeds } from '../data/ram.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Comparateur de bande passante : des barres qui se remplissent au scroll,
// avec le débit (Go/s) qui compte jusqu'à sa valeur. Notre kit en rose.
const MAX_BW = Math.max(...ramSpeeds.map((s) => s.bw));

export default function RamSpeedCompare() {
  const reducedMotion = usePrefersReducedMotion();
  // Démarre déjà « rempli » sans animation (reduced-motion ou pas d'observer).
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
        {ramSpeeds.map((s) => (
          <div key={s.id}>
            <div className="mb-1 flex items-baseline justify-between text-sm">
              <span>
                <span className={`font-bold ${s.isMine ? 'text-pink-300' : 'text-slate-200'}`}>
                  {s.label}
                </span>
                <span className="ml-2 text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                  {s.sub}
                </span>
              </span>
              <BwCounter value={s.bw} run={run} reducedMotion={reducedMotion} isMine={s.isMine} />
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
              <div
                className="h-full rounded-full"
                style={{
                  width: run ? `${(s.bw / MAX_BW) * 100}%` : '0%',
                  backgroundColor: s.isMine ? '#ff0080' : '#0891b2',
                  transition: reducedMotion ? 'none' : 'width 1.1s cubic-bezier(0.16,1,0.3,1)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
        Notre kit débite <strong className="text-pink-300">~25 % de plus</strong> qu&apos;une DDR5
        de base, et près du <strong className="text-slate-200">double</strong> d&apos;une DDR4 — de
        quoi nourrir le processeur sans le faire attendre.
      </p>
    </div>
  );
}

// Compteur qui monte jusqu'à `value` Go/s quand `run` passe à vrai.
function BwCounter({ value, run, reducedMotion, isMine }) {
  const [shown, setShown] = useState(() => (reducedMotion ? value : 0));

  useEffect(() => {
    if (!run || reducedMotion) return undefined;
    let frame = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, value, reducedMotion]);

  return (
    <span className={`font-display font-black ${isMine ? 'text-pink-300' : 'text-white'}`}>
      {shown} <span className="text-xs font-semibold">Go/s</span>
    </span>
  );
}
