import { useEffect, useRef, useState } from 'react';
import { loadRacers } from '../data/storage.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Course de chargement : le même « jeu » se lance depuis 3 supports. Les durées
// de la démo sont proportionnelles aux vrais temps (compressés pour rester
// regardables) ; les étiquettes affichent les ordres de grandeur réels.
const RACERS = loadRacers.map((r) => ({
  ...r,
  // Temps réel indicatif de chargement d'un gros jeu, et durée démo compressée.
  realSeconds: r.id === 'nvme' ? 4 : r.id === 'sata' ? 9 : 35,
  demoMs: r.id === 'nvme' ? 1100 : r.id === 'sata' ? 2500 : 9600,
}));

export default function LoadRace() {
  const reducedMotion = usePrefersReducedMotion();
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);
  const frameRef = useRef(0);
  const maxDemo = Math.max(...RACERS.map((r) => r.demoMs));

  useEffect(() => {
    if (!running) return undefined;
    startRef.current = performance.now();
    const tick = (now) => {
      const e = now - startRef.current;
      setElapsed(e);
      if (e >= maxDemo) {
        setRunning(false);
        return;
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [running, maxDemo]);

  const launch = () => {
    if (reducedMotion) {
      setElapsed(maxDemo);
      return;
    }
    setElapsed(0);
    setRunning(true);
  };

  const finished = elapsed >= maxDemo && !running;

  return (
    <div>
      <div className="flex flex-col gap-4">
        {RACERS.map((r) => {
          const progress = Math.min(elapsed / r.demoMs, 1);
          const done = progress >= 1;
          const color = r.id === 'nvme' ? '#ff0080' : r.id === 'sata' ? '#0891b2' : '#ff8c00';
          return (
            <div key={r.id}>
              <div className="mb-1 flex items-baseline justify-between text-sm">
                <span>
                  <span className={`font-bold ${r.isMine ? 'text-pink-300' : 'text-slate-200'}`}>
                    {r.label}
                  </span>
                  <span className="ml-2 text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                    {r.sub}
                  </span>
                </span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: done ? '#4ade80' : 'var(--theme-text-muted)' }}
                >
                  {done
                    ? `✓ lancé (≈ ${r.realSeconds} s réelles)`
                    : `${Math.round(progress * 100)} %`}
                </span>
              </div>
              <div className="h-4 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress * 100}%`,
                    backgroundColor: color,
                    boxShadow: done ? 'none' : `0 0 12px ${color}`,
                    transition: 'width 0.05s linear',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={launch}
          disabled={running}
          className="cursor-pointer rounded-lg bg-gradient-to-r from-pink-600 to-violet-600 px-6 py-2.5 font-bold text-white shadow-[0_0_25px_rgba(255,0,128,0.35)] transition-all duration-200 hover:shadow-[0_0_40px_rgba(255,0,128,0.55)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {running ? 'Chargement…' : finished ? 'Relancer la course' : 'Lancer le jeu'}
        </button>
        {finished && (
          <p className="text-sm font-semibold text-teal-300" aria-live="polite">
            → Le NVMe a fini <strong>~9× plus vite</strong> que le disque dur.
          </p>
        )}
      </div>
    </div>
  );
}
