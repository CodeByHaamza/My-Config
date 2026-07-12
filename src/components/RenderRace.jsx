import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Course de rendu : deux panneaux « rendent » la même image tuile par tuile,
// comme un moteur de rendu. Le processeur à 16 cœurs peint 16 tuiles à la
// fois, celui à 1 cœur une seule → il finit ~16× plus lentement. Illustration
// concrète du parallélisme (idée du brief).
const GRID = 8; // 8×8 = 64 tuiles
const TILES = GRID * GRID;
const STEP_MS = 90; // temps de rendu d'un lot de tuiles

// Couleur de chaque tuile : un dégradé « coucher de soleil » cohérent pour que
// l'image paraisse se reconstituer.
const TILE_COLORS = Array.from({ length: TILES }, (_, i) => {
  const row = Math.floor(i / GRID);
  const col = i % GRID;
  const hue = 330 - (row / GRID) * 150 - (col / GRID) * 20;
  const light = 40 + (1 - row / GRID) * 25;
  return `hsl(${hue}, 70%, ${light}%)`;
});

function RenderPanel({ title, subtitle, rendered, done, timeMs, highlight }) {
  return (
    <div
      className={`rounded-xl border p-3 ${
        highlight ? 'border-pink-500/40 bg-pink-500/5' : 'border-white/10 bg-white/[0.02]'
      }`}
    >
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-sm font-bold text-white">{title}</p>
          <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
            {subtitle}
          </p>
        </div>
        <span className="font-mono text-sm font-bold" style={{ color: 'var(--theme-text-muted)' }}>
          {(timeMs / 1000).toFixed(1)} s
        </span>
      </div>
      <div
        className="mt-3 grid aspect-square w-full gap-[2px]"
        style={{ gridTemplateColumns: `repeat(${GRID}, 1fr)` }}
      >
        {TILE_COLORS.map((color, i) => (
          <div
            key={i}
            className="rounded-[2px] transition-colors duration-100"
            style={{ backgroundColor: i < rendered ? color : 'rgba(255,255,255,0.04)' }}
          />
        ))}
      </div>
      <p
        className="mt-2 text-center text-xs font-semibold"
        style={{ color: 'var(--theme-text-muted)' }}
      >
        {done ? '✓ Terminé' : `${rendered} / ${TILES} tuiles`}
      </p>
    </div>
  );
}

export default function RenderRace() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const startRef = useRef(0);
  const frameRef = useRef(0);

  const singleTiles = Math.min(Math.floor(elapsed / STEP_MS), TILES);
  const multiTiles = Math.min(Math.floor(elapsed / STEP_MS) * 16, TILES);
  const singleDone = singleTiles >= TILES;
  const multiDone = multiTiles >= TILES;
  const singleTime = Math.min(elapsed, TILES * STEP_MS);
  const multiTime = Math.min(elapsed, Math.ceil(TILES / 16) * STEP_MS);

  useEffect(() => {
    if (!running) return undefined;
    startRef.current = performance.now();
    const tick = (now) => {
      const e = now - startRef.current;
      setElapsed(e);
      if (e >= TILES * STEP_MS) {
        setRunning(false);
        return;
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [running]);

  const launch = () => {
    // Sans animation : on affiche directement l'état final (pas de course).
    if (reducedMotion) {
      setElapsed(TILES * STEP_MS);
      return;
    }
    setElapsed(0);
    setRunning(true);
  };

  const finished = singleDone && multiDone && !running;
  const speedup = (singleTime / Math.max(multiTime, 1)).toFixed(0);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <RenderPanel
          title="16 cœurs"
          subtitle="16 tuiles à la fois"
          rendered={multiTiles}
          done={multiDone}
          timeMs={multiTime}
          highlight
        />
        <RenderPanel
          title="1 seul cœur"
          subtitle="1 tuile à la fois"
          rendered={singleTiles}
          done={singleDone}
          timeMs={singleTime}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={launch}
          disabled={running}
          className="cursor-pointer rounded-lg bg-gradient-to-r from-pink-600 to-violet-600 px-6 py-2.5 font-bold text-white shadow-[0_0_25px_rgba(255,0,128,0.35)] transition-all duration-200 hover:shadow-[0_0_40px_rgba(255,0,128,0.55)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {running ? 'Rendu en cours…' : finished ? 'Relancer' : 'Lancer le rendu'}
        </button>
        {finished && (
          <p className="text-sm font-semibold text-teal-300" aria-live="polite">
            → Les 16 cœurs ont fini <strong>~{speedup}× plus vite</strong>.
          </p>
        )}
      </div>
    </div>
  );
}
