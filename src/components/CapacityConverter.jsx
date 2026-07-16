import { useEffect, useState } from 'react';
import { capacityUnits, CAPACITY_GB } from '../data/storage.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// « Que tient-on dans 12 To ? » — on choisit une unité (jeux, films, photos,
// musiques) et le compteur convertit, avec une grille d'icônes illustrative.
function formatCount(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace('.', ',')} M`;
  if (n >= 10_000) return `${Math.round(n / 1000)} 000`;
  return new Intl.NumberFormat('fr-FR').format(n);
}

const GRID = 48; // icônes affichées (échantillon illustratif)

export default function CapacityConverter() {
  const reducedMotion = usePrefersReducedMotion();
  const [unitId, setUnitId] = useState('games');
  const unit = capacityUnits.find((u) => u.id === unitId);
  const total = Math.floor(CAPACITY_GB / unit.unitGb);

  // Compteur animé vers la valeur cible (rAF lancé après le premier rendu).
  const [shown, setShown] = useState(() => (reducedMotion ? total : 0));
  useEffect(() => {
    if (reducedMotion) return undefined;
    let frame = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(total * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [total, reducedMotion]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir une unité">
        {capacityUnits.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setUnitId(id)}
            aria-pressed={id === unitId}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
              id === unitId
                ? 'border-pink-500 bg-pink-500/15 text-pink-300'
                : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid items-center gap-5 md:grid-cols-[auto_1fr]">
        {/* Compteur */}
        <div className="text-center md:pr-6">
          <p className="font-display text-5xl font-black text-white sm:text-6xl" aria-live="polite">
            {formatCount(reducedMotion ? total : shown)}
          </p>
          <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--theme-text-muted)' }}>
            {unit.label.toLowerCase()} dans nos 12 To
          </p>
          <p className="mt-2 text-xs text-slate-500">
            (≈ {unit.unitGb >= 1 ? `${unit.unitGb} Go` : `${unit.unitGb * 1000} Mo`} par{' '}
            {unit.singular})
          </p>
        </div>

        {/* Grille d'icônes illustrative */}
        <div
          className="grid grid-cols-12 gap-1.5 rounded-xl border border-white/10 bg-slate-950/40 p-3"
          aria-hidden="true"
        >
          {Array.from({ length: GRID }, (_, i) => (
            <svg
              key={`${unitId}-${i}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke={i % 3 === 0 ? '#ff0080' : i % 3 === 1 ? '#40e0d0' : '#8a2be2'}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-full w-full opacity-80"
              style={
                reducedMotion
                  ? undefined
                  : { animation: `hero-in 0.4s ease-out both`, animationDelay: `${i * 12}ms` }
              }
            >
              <path d={unit.emojiPath} />
            </svg>
          ))}
        </div>
      </div>

      {/* Répartition SSD / HDD */}
      <div className="mt-5">
        <div className="flex h-6 w-full overflow-hidden rounded-full border border-white/10">
          <div
            className="flex h-full items-center justify-center bg-pink-500/70 text-[10px] font-bold tracking-wider text-white uppercase"
            style={{ width: `${(4000 / CAPACITY_GB) * 100}%` }}
          >
            SSD · 4 To
          </div>
          <div
            className="flex h-full items-center justify-center bg-cyan-600/70 text-[10px] font-bold tracking-wider text-white uppercase"
            style={{ width: `${(8000 / CAPACITY_GB) * 100}%` }}
          >
            HDD · 8 To
          </div>
        </div>
        <p className="mt-2 text-xs" style={{ color: 'var(--theme-text-muted)' }}>
          Le tiers rapide (SSD) pour Windows, les jeux et les projets — les deux tiers économiques
          (HDD) pour les archives.
        </p>
      </div>
    </div>
  );
}
