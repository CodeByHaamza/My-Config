import { useState } from 'react';
import { argbEffects, argbSwatches } from '../data/caseData.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Customiseur ARGB de la vitre : le visiteur choisit un effet + une couleur, et
// l'intérieur du boîtier (vu à travers le verre) réagit — les 4 Light Wings
// s'illuminent. Aperçu 100 % CSS (même principe que le customiseur RAM).
export default function CaseGlassArgb() {
  const reducedMotion = usePrefersReducedMotion();
  const [effect, setEffect] = useState('rainbow');
  const [color, setColor] = useState('#ff0080');
  const colorActive = effect === 'static' || effect === 'breathing';
  const isDynamic = effect === 'rainbow';

  const fanColor = (i) => (isDynamic ? `hsl(${(i / 4) * 360}, 90%, 58%)` : color);

  return (
    <div className="grid gap-6 md:grid-cols-2 md:items-center">
      {/* Aperçu : intérieur du boîtier vu à travers la vitre */}
      <div
        className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-950/70 sm:h-72"
        role="img"
        aria-label="Aperçu de l'éclairage ARGB du boîtier à travers la vitre"
      >
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.06]"
          aria-hidden="true"
        />
        <div className="flex gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex h-40 w-10 items-center justify-center rounded-full border border-white/10 sm:h-48 sm:w-12"
              style={{
                background: `radial-gradient(circle, ${fanColor(i)}55, transparent 70%)`,
                boxShadow: `0 0 26px ${fanColor(i)}`,
                animation:
                  reducedMotion || effect !== 'breathing'
                    ? undefined
                    : 'ram-breathe 2s ease-in-out infinite',
              }}
            >
              <div
                className="h-[68%] w-[68%] rounded-full border-2"
                style={{
                  borderColor: fanColor(i),
                  animation: reducedMotion
                    ? undefined
                    : `case-fan-spin ${2.4 + i * 0.3}s linear infinite`,
                }}
              >
                <div
                  className="mx-auto mt-[8%] h-[42%] w-[10%] rounded-full"
                  style={{ background: fanColor(i) }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contrôles */}
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-pink-400 uppercase">Effet</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choisir un effet ARGB">
          {argbEffects.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setEffect(id)}
              aria-pressed={id === effect}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
                id === effect
                  ? 'border-pink-500 bg-pink-500/15 text-pink-300'
                  : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs font-bold tracking-[0.2em] text-pink-400 uppercase">
          Couleur{' '}
          {!colorActive && <span className="text-slate-500">(effets statique / respiration)</span>}
        </p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choisir une couleur">
          {argbSwatches.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => setColor(swatch)}
              disabled={!colorActive}
              aria-label={`Couleur ${swatch}`}
              aria-pressed={color === swatch}
              className={`h-9 w-9 cursor-pointer rounded-full border-2 transition-transform duration-150 disabled:cursor-not-allowed disabled:opacity-35 ${
                color === swatch ? 'border-white' : 'border-white/20'
              }`}
              style={{ backgroundColor: swatch, boxShadow: `0 0 12px ${swatch}80` }}
            />
          ))}
        </div>

        <p className="mt-5 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
          Les 4 Light Wings sont <strong className="text-slate-200">adressables</strong> et pilotées
          par le hub inclus — synchronisables avec la RAM et le watercooling pour un thème unique.
        </p>
      </div>
    </div>
  );
}
