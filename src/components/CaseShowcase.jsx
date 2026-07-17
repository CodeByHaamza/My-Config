import { Link } from 'react-router-dom';
import { caseParts, caseFans } from '../data/caseData.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Piste « vitrine » : le build vu à travers le verre trempé. Chaque composant
// est à sa place dans le boîtier et renvoie vers sa propre page — la page
// Boîtier devient ainsi la conclusion de l'univers Composants. 100 % CSS.
export default function CaseShowcase() {
  const reducedMotion = usePrefersReducedMotion();
  const parts = caseParts.filter((p) => !p.backdrop);
  const backdrop = caseParts.find((p) => p.backdrop);

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-slate-950 to-[#0a0f1a]"
      style={{ aspectRatio: '4 / 3' }}
    >
      {/* Reflet du verre trempé */}
      <div
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.07]"
        aria-hidden="true"
      />

      {/* Ventilateurs de façade (avant du boîtier, à droite) */}
      {caseFans.map((fan, i) => (
        <div
          key={i}
          className="absolute right-[2%] flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03]"
          style={{
            top: `${fan.cy - 13}%`,
            height: '26%',
            aspectRatio: '1 / 1',
          }}
          aria-hidden="true"
        >
          <div
            className="h-[70%] w-[70%] rounded-full border-2 border-cyan-400/25"
            style={{
              animation: reducedMotion ? undefined : `case-fan-spin ${3 + i}s linear infinite`,
            }}
          >
            <div className="mx-auto mt-[6%] h-[44%] w-[8%] rounded-full bg-cyan-400/30" />
          </div>
        </div>
      ))}

      {/* Carte mère : fond (non cliquable, sert de tray) */}
      {backdrop && (
        <div
          className="absolute rounded-md border"
          style={{
            left: `${backdrop.x}%`,
            top: `${backdrop.y}%`,
            width: `${backdrop.w}%`,
            height: `${backdrop.h}%`,
            borderColor: `${backdrop.color}40`,
            background: `linear-gradient(160deg, ${backdrop.color}14, transparent)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Composants cliquables */}
      {parts.map((part) => (
        <Link
          key={part.id}
          to={part.route}
          className="group absolute z-10 flex flex-col items-center justify-center rounded-md border text-center transition-transform duration-200 hover:z-30 hover:scale-[1.04]"
          style={{
            left: `${part.x}%`,
            top: `${part.y}%`,
            width: `${part.w}%`,
            height: `${part.h}%`,
            borderColor: part.color,
            backgroundColor: `${part.color}1f`,
            boxShadow: `0 0 12px ${part.color}44`,
          }}
        >
          <span
            className="px-1 text-[10px] leading-tight font-bold sm:text-xs"
            style={{ color: part.color }}
          >
            {part.label}
          </span>
          <span className="text-[8px] text-white/0 transition-colors duration-200 group-hover:text-white/80 sm:text-[10px]">
            Explorer →
          </span>
        </Link>
      ))}

      {/* Mention vitre */}
      <p className="pointer-events-none absolute bottom-2 left-3 z-20 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
        À travers la vitre · clique une pièce
      </p>
    </div>
  );
}
