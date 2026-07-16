import { useEffect, useRef, useState } from 'react';
import { assemblyParts, assemblyLinks } from '../data/mobo.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// L'assemblage du PC, vue du dessus, 100 % CSS/SVG : au départ la carte mère
// est nue ; « Assembler » fait voler chaque composant jusqu'à son emplacement
// (transitions CSS échelonnées) ; une fois tout posé, les liaisons s'allument
// et des impulsions circulent entre les composants — ils « communiquent ».
const STAGGER = 320; // ms entre deux poses
const FLY = 650; // durée du vol d'un composant

export default function MoboAssembly() {
  const reducedMotion = usePrefersReducedMotion();
  // 'bare' → carte nue · 'building' → composants en vol · 'linked' → communication
  const [phase, setPhase] = useState(() => (reducedMotion ? 'linked' : 'bare'));
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const assemble = () => {
    if (reducedMotion) {
      setPhase('linked');
      return;
    }
    setPhase('building');
    timerRef.current = setTimeout(
      () => setPhase('linked'),
      assemblyParts.length * STAGGER + FLY + 200,
    );
  };

  const reset = () => {
    clearTimeout(timerRef.current);
    setPhase('bare');
  };

  const placed = phase !== 'bare';
  const linked = phase === 'linked';

  return (
    <div>
      <div
        className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-slate-950/70 to-[#0a0f1a]"
        style={{ aspectRatio: '10 / 7' }}
      >
        {/* ── La carte mère (fond SVG) ── */}
        <svg
          viewBox="0 0 100 70"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          {/* PCB */}
          <rect
            x="2"
            y="3"
            width="62"
            height="64"
            rx="2"
            fill="#0d1a14"
            stroke="#1e3a2f"
            strokeWidth="0.4"
          />
          {/* Socket AM5 */}
          <rect
            x="20"
            y="15"
            width="13"
            height="11"
            rx="0.6"
            fill="#101d16"
            stroke="#2dd4bf"
            strokeWidth="0.25"
            strokeDasharray="1 0.6"
          />
          {/* Slots RAM */}
          <rect
            x="41"
            y="7"
            width="4"
            height="30"
            rx="0.4"
            fill="#101d16"
            stroke="#ec4899"
            strokeWidth="0.2"
            strokeDasharray="1 0.6"
          />
          <rect
            x="47"
            y="7"
            width="4"
            height="30"
            rx="0.4"
            fill="#101d16"
            stroke="#ec4899"
            strokeWidth="0.2"
            strokeDasharray="1 0.6"
          />
          {/* Slots M.2 */}
          <rect
            x="22"
            y="33"
            width="16"
            height="3.2"
            rx="0.4"
            fill="#101d16"
            stroke="#8b5cf6"
            strokeWidth="0.2"
            strokeDasharray="1 0.6"
          />
          <rect
            x="22"
            y="59"
            width="16"
            height="3.2"
            rx="0.4"
            fill="#101d16"
            stroke="#8b5cf6"
            strokeWidth="0.2"
            strokeDasharray="1 0.6"
          />
          {/* Slot PCIe x16 */}
          <rect
            x="8"
            y="41"
            width="48"
            height="2.2"
            rx="0.4"
            fill="#101d16"
            stroke="#22d3ee"
            strokeWidth="0.2"
            strokeDasharray="1 0.6"
          />
          {/* Chipset */}
          <rect
            x="48"
            y="50"
            width="6"
            height="6"
            rx="0.6"
            fill="#14231b"
            stroke="#334155"
            strokeWidth="0.25"
          />
          <text x="51" y="54" textAnchor="middle" fill="#475569" fontSize="1.6" fontWeight="600">
            B850
          </text>
          {/* Connecteur 24 broches (bord droit) */}
          <rect
            x="61.5"
            y="26"
            width="2"
            height="10"
            rx="0.4"
            fill="#14231b"
            stroke="#f43f5e"
            strokeWidth="0.2"
          />
          {/* Vis / trous */}
          {[
            [4, 5],
            [60, 5],
            [4, 64],
            [60, 64],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.7" fill="#1e293b" />
          ))}

          {/* ── Liaisons de communication ── */}
          {linked &&
            assemblyLinks.map(({ from, to, color }, i) => {
              const path = `M ${from[0]} ${from[1] * 0.7} L ${to[0]} ${to[1] * 0.7}`;
              return (
                <g key={i}>
                  <path d={path} stroke={color} strokeWidth="0.35" opacity="0.35" fill="none" />
                  {!reducedMotion && (
                    <circle r="0.8" fill={color}>
                      <animateMotion
                        dur={`${1.4 + i * 0.25}s`}
                        begin={`${i * 0.18}s`}
                        repeatCount="indefinite"
                        path={path}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
        </svg>

        {/* ── Les composants (HTML positionné) ── */}
        {assemblyParts.map(({ id, label, x, y, w, h, color, from, round, labelAtBottom }, i) => (
          <div
            key={id}
            className={`absolute flex justify-center font-mono text-[10px] font-bold text-white/90 sm:text-xs ${round ? 'rounded-full' : 'rounded-[4px]'} ${labelAtBottom ? 'items-end pb-1' : 'items-center'}`}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${w}%`,
              height: `${h}%`,
              backgroundColor: `${color}26`,
              border: `1.5px solid ${color}`,
              boxShadow: linked ? `0 0 14px ${color}66` : 'none',
              opacity: placed ? 1 : 0,
              transform: placed
                ? 'translate(0, 0) rotate(0deg)'
                : `translate(${from[0]}px, ${from[1]}px) rotate(${(i % 2 ? -1 : 1) * 18}deg)`,
              transition: reducedMotion
                ? 'none'
                : `transform ${FLY}ms cubic-bezier(0.22, 1.2, 0.36, 1) ${i * STAGGER}ms, opacity 300ms ease ${i * STAGGER}ms, box-shadow 600ms ease`,
            }}
          >
            {label}
          </div>
        ))}

        {/* Étiquette d'état */}
        <p
          className="pointer-events-none absolute right-3 bottom-2 text-[10px] font-bold tracking-widest uppercase"
          style={{ color: linked ? '#2dd4bf' : '#475569' }}
          aria-live="polite"
        >
          {phase === 'bare' && 'Carte mère nue'}
          {phase === 'building' && 'Assemblage…'}
          {linked && '● Tout le monde communique'}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {phase === 'bare' ? (
          <button
            type="button"
            onClick={assemble}
            className="cursor-pointer rounded-lg bg-gradient-to-r from-pink-600 to-violet-600 px-6 py-2.5 font-bold text-white shadow-[0_0_25px_rgba(255,0,128,0.35)] transition-all duration-200 hover:shadow-[0_0_40px_rgba(255,0,128,0.55)]"
          >
            Assembler le PC
          </button>
        ) : (
          <button
            type="button"
            onClick={reset}
            disabled={phase === 'building'}
            className="cursor-pointer rounded-lg border border-white/20 bg-white/5 px-6 py-2.5 font-bold text-slate-100 transition-colors duration-200 hover:border-white/40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {phase === 'building' ? 'Assemblage…' : 'Tout démonter'}
          </button>
        )}
        {linked && (
          <p className="text-sm font-semibold text-teal-300" aria-live="polite">
            → Chaque trait lumineux est un échange de données, orchestré par la carte mère.
          </p>
        )}
      </div>
    </div>
  );
}
