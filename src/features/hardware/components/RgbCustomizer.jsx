import { Suspense, lazy, useState } from 'react';
import { useIsMobile } from '@/shared/hooks/useIsMobile.js';
import { rgbEffects, rgbSwatches } from '@/features/hardware/data/ram.js';

// Le customiseur RGB : le visiteur choisit un effet + une couleur, l'aperçu
// 3D des barrettes réagit en direct. 3D desktop uniquement (lazy) ; aperçu CSS
// léger sur mobile.
const RamSticks3D = lazy(() => import('@/features/hardware/components/RamSticks3D.jsx'));

function MobilePreview({ effect, color }) {
  const isDynamic = effect === 'rainbow' || effect === 'wave';
  return (
    <div
      className="flex h-40 items-center justify-center rounded-xl border border-white/10 bg-panel"
      role="img"
      aria-label="Aperçu de l'éclairage RGB des barrettes"
    >
      <div className="flex gap-1.5">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="h-10 w-3 rounded-full"
            style={{
              background: isDynamic ? `hsl(${(i / 10) * 360}, 90%, 55%)` : color,
              boxShadow: `0 0 10px ${isDynamic ? `hsl(${(i / 10) * 360}, 90%, 55%)` : color}`,
              animation: effect === 'breathing' ? 'ram-breathe 2s ease-in-out infinite' : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function RgbCustomizer() {
  const [effect, setEffect] = useState('rainbow');
  const [color, setColor] = useState('#ff4d94');
  const isMobile = useIsMobile();
  const colorActive = effect === 'static' || effect === 'breathing';

  return (
    <div className="grid gap-6 md:grid-cols-2 md:items-center">
      <div className="h-64 sm:h-72">
        {isMobile ? (
          <MobilePreview effect={effect} color={color} />
        ) : (
          <Suspense
            fallback={
              <div className="h-full w-full rounded-xl border border-white/10 bg-white/[0.02]" />
            }
          >
            <RamSticks3D effect={effect} color={color} />
          </Suspense>
        )}
      </div>

      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">Effet</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choisir un effet RGB">
          {rgbEffects.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setEffect(id)}
              aria-pressed={id === effect}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
                id === effect
                  ? 'border-accent bg-accent/15 text-accent-soft'
                  : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs font-bold tracking-[0.2em] text-accent uppercase">
          Couleur{' '}
          {!colorActive && <span className="text-slate-400">(effets statique / respiration)</span>}
        </p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choisir une couleur">
          {rgbSwatches.map((swatch) => (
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

        <p className="mt-5 text-sm leading-relaxed text-muted">
          Le vrai bandeau est <strong className="text-slate-200">adressable</strong> : chaque LED se
          pilote indépendamment, synchronisable avec le reste du PC.
        </p>
      </div>
    </div>
  );
}
