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
      {/* Aperçu : intérieur du boîtier vu à travers la vitre teintée */}
      <div
        className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#070a10] p-4 sm:h-72"
        role="img"
        aria-label="Aperçu de l'éclairage ARGB du boîtier à travers la vitre"
      >
        {/* Wash de couleur ambiant (l'éclairage qui baigne l'intérieur) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDynamic
              ? 'linear-gradient(120deg, #ff008033, #22d3ee33, #a855f733, #22c55e33)'
              : `radial-gradient(circle at 30% 40%, ${color}40, transparent 70%)`,
            animation:
              reducedMotion || effect !== 'breathing'
                ? undefined
                : 'ram-breathe 2.4s ease-in-out infinite',
          }}
          aria-hidden="true"
        />

        {/* Silhouette de boîtier : colonne de 3 ventilos + bandeau LED */}
        <div className="relative flex h-full w-full items-stretch gap-4 rounded-lg border border-white/10 bg-black/30 p-4">
          {/* Colonne de ventilos (façade) */}
          <div className="flex flex-col justify-around">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="relative flex items-center justify-center rounded-full"
                style={{
                  height: '30%',
                  aspectRatio: '1 / 1',
                  boxShadow: `0 0 22px ${fanColor(i)}aa`,
                  animation:
                    reducedMotion || effect !== 'breathing'
                      ? undefined
                      : 'ram-breathe 2.4s ease-in-out infinite',
                }}
              >
                <div
                  className="h-full w-full rounded-full border-2"
                  style={{ borderColor: fanColor(i) }}
                >
                  <div
                    className="grid h-full w-full place-items-center"
                    style={{
                      animation: reducedMotion
                        ? undefined
                        : `case-fan-spin ${2.6 + i * 0.3}s linear infinite`,
                    }}
                  >
                    {[0, 60, 120].map((deg) => (
                      <span
                        key={deg}
                        className="col-start-1 row-start-1 h-[42%] w-[7%] rounded-full opacity-70"
                        style={{ background: fanColor(i), transform: `rotate(${deg}deg)` }}
                      />
                    ))}
                    <span
                      className="col-start-1 row-start-1 h-[18%] w-[18%] rounded-full"
                      style={{ background: fanColor(i) }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Intérieur suggéré + bandeau LED vertical sur le bord */}
          <div className="relative flex-1 rounded-md border border-white/5 bg-white/[0.02]">
            <div className="absolute inset-4 space-y-2">
              <div className="h-1/3 rounded border border-white/5 bg-white/[0.02]" />
              <div className="h-4 rounded border border-white/5 bg-white/[0.02]" />
              <div className="h-8 rounded border border-white/5 bg-white/[0.02]" />
            </div>
            <div
              className="absolute inset-y-3 right-2 w-1.5 rounded-full"
              style={{
                background: isDynamic
                  ? 'linear-gradient(#ff0080, #22d3ee, #a855f7, #22c55e)'
                  : color,
                boxShadow: `0 0 14px ${isDynamic ? '#a855f7' : color}`,
                animation:
                  reducedMotion || effect !== 'breathing'
                    ? undefined
                    : 'ram-breathe 2.4s ease-in-out infinite',
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Reflet du verre */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.06]"
          aria-hidden="true"
        />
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
