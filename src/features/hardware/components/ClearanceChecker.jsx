import { clearances } from '@/features/hardware/data/caseData.js';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';

// « Est-ce que tout rentre ? » : pour chaque limite du boîtier, on compare la
// place disponible à la taille de notre vraie pièce, et on montre la marge.
// Rassurant, et concret : le boîtier a été choisi pour ne jamais être à l'étroit.
export default function ClearanceChecker() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="space-y-5">
      {clearances.map(({ id, label, part, max, actual }) => {
        const usedPct = Math.min((actual / max) * 100, 100);
        const margin = max - actual;
        return (
          <div key={id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
              <span className="font-bold text-white">{label}</span>
              <span className="text-slate-400">
                <span className="font-bold text-emerald-300">{actual} mm</span> occupés / {max} mm
                dispo
              </span>
            </div>
            <div className="relative mt-2 h-6 w-full overflow-hidden rounded-lg border border-white/10 bg-white/5">
              {/* Pièce réelle */}
              <div
                className="absolute inset-y-0 left-0 flex items-center rounded-lg bg-gradient-to-r from-emerald-500/40 to-accent-2/40"
                style={{
                  width: reducedMotion ? `${usedPct}%` : undefined,
                  animation: reducedMotion ? undefined : `clearance-grow 0.9s ease-out forwards`,
                  ['--target-w']: `${usedPct}%`,
                }}
              >
                <span className="truncate pl-2 text-xs font-bold text-white sm:text-xs">
                  {part}
                </span>
              </div>
              {/* Repère de marge à droite */}
              <span className="absolute inset-y-0 right-2 flex items-center text-xs font-bold text-emerald-300 sm:text-xs">
                +{margin} mm ✓
              </span>
            </div>
          </div>
        );
      })}
      <p className="text-xs leading-relaxed text-slate-400">
        À chaque fois, une marge confortable : la RTX 5080 « tank », le radiateur 360 mm et l’alim
        rentrent tous sans forcer. C’est ça, choisir un grand tour.
      </p>
    </div>
  );
}
