import { useEffect, useRef, useState } from 'react';
import { powerRails, loadScenarios, PSU_CAPACITY } from '../data/psu.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Signature de la page Alimentation : le courant part de la prise murale,
// traverse le bloc d'alim, et se distribue vers chaque composant. On choisit un
// scénario de charge (bureau / gaming / max) et tout réagit en direct : le
// nombre de watts tirés grimpe, la jauge de capacité se remplit, et l'intensité
// des « impulsions » lumineuses sur chaque câble suit la consommation réelle.
// 100 % CSS/SVG. prefers-reduced-motion → tout est statique, valeurs finales.

// Positions en % du conteneur, partagées entre les câbles SVG (fond) et les
// blocs HTML (au-dessus) pour qu'ils restent alignés.
const PSU = { left: 25, top: 30, width: 27, height: 40 };
const PSU_OUT = { x: PSU.left + PSU.width, y: PSU.top + PSU.height / 2 }; // 52, 50
const WALL_OUT = { x: 17, y: 50 };
const NODE = { left: 74, width: 23, height: 15 };
const NODE_CY = [11.5, 30.5, 49.5, 68.5, 87.5];

const maxRail = Math.max(...powerRails.map((r) => r.watts));

function useCountUp(target, reducedMotion) {
  const [value, setValue] = useState(() => target);
  const rafRef = useRef(0);
  const fromRef = useRef(target);
  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return undefined;
    // Toujours passer par rAF (jamais de setState synchrone dans l'effet) ;
    // en reduced-motion, DURATION 0 saute directement à la valeur finale.
    const start = performance.now();
    const DURATION = reducedMotion ? 0 : 550;
    const tick = (now) => {
      const t = DURATION === 0 ? 1 : Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
      else fromRef.current = target;
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, reducedMotion]);
  return value;
}

export default function PowerFlow() {
  const reducedMotion = usePrefersReducedMotion();
  const [scenarioId, setScenarioId] = useState('gaming');
  const scenario = loadScenarios.find((s) => s.id === scenarioId) ?? loadScenarios[0];

  const rails = powerRails.map((r) => ({ ...r, live: Math.round(r.watts * scenario.factor) }));
  const total = rails.reduce((sum, r) => sum + r.live, 0);
  const displayTotal = useCountUp(total, reducedMotion);
  const pct = Math.min((total / PSU_CAPACITY) * 100, 100);
  const headroom = Math.max(PSU_CAPACITY - total, 0);

  return (
    <div>
      {/* ── Sélecteur de scénario de charge ── */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Scénario de charge">
        {loadScenarios.map((s) => {
          const active = s.id === scenarioId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setScenarioId(s.id)}
              aria-pressed={active}
              className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold transition-colors duration-200 ${
                active
                  ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
              }`}
            >
              {s.label}
            </button>
          );
        })}
        <p className="flex items-center text-xs text-slate-400">{scenario.note}</p>
      </div>

      {/* ── Schéma de distribution ── */}
      <div
        className="relative mt-5 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-slate-950/70 to-[#0a0f1a]"
        style={{ aspectRatio: '16 / 10' }}
      >
        {/* Câbles + courant (fond) */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Secteur : prise murale → alim */}
          <line
            x1={WALL_OUT.x}
            y1={WALL_OUT.y}
            x2={PSU.left}
            y2={WALL_OUT.y}
            stroke="#facc15"
            strokeWidth="0.7"
            opacity="0.5"
          />
          {!reducedMotion && (
            <circle r="1" fill="#fde047">
              <animateMotion
                dur="0.9s"
                repeatCount="indefinite"
                path={`M ${WALL_OUT.x} ${WALL_OUT.y} L ${PSU.left} ${WALL_OUT.y}`}
              />
            </circle>
          )}

          {/* Alim → chaque composant */}
          <g key={scenarioId}>
            {rails.map((rail, i) => {
              const cy = NODE_CY[i];
              const path = `M ${PSU_OUT.x} ${PSU_OUT.y} C ${PSU_OUT.x + 11} ${PSU_OUT.y}, ${NODE.left - 11} ${cy}, ${NODE.left} ${cy}`;
              const intensity = rail.live / maxRail; // 0..1
              const count =
                rail.live <= 1 ? 1 : Math.min(Math.max(Math.round(rail.live / 90), 1), 4);
              const dur = 2.3 - intensity * 1.3;
              return (
                <g key={rail.id}>
                  <path
                    d={path}
                    fill="none"
                    stroke={rail.color}
                    strokeWidth="0.6"
                    opacity={0.25 + intensity * 0.4}
                  />
                  {!reducedMotion &&
                    rail.live > 2 &&
                    Array.from({ length: count }, (_, k) => (
                      <circle key={k} r={0.9 + intensity} fill={rail.color}>
                        <animateMotion
                          dur={`${dur}s`}
                          begin={`${(dur / count) * k}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>
                    ))}
                </g>
              );
            })}
          </g>
        </svg>

        {/* Prise murale */}
        <div
          className="absolute flex flex-col items-center justify-center rounded-md border border-yellow-400/40 bg-yellow-400/5"
          style={{ left: '3%', top: '41%', width: '14%', height: '18%' }}
        >
          <span className="text-[10px] font-bold text-yellow-300 sm:text-xs">230 V</span>
          <span className="text-[8px] text-slate-400 sm:text-[10px]">secteur</span>
        </div>

        {/* Bloc d'alimentation */}
        <div
          className="absolute flex flex-col items-center justify-center rounded-lg border-2 border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_24px_rgba(34,211,238,0.25)]"
          style={{
            left: `${PSU.left}%`,
            top: `${PSU.top}%`,
            width: `${PSU.width}%`,
            height: `${PSU.height}%`,
          }}
        >
          <span className="font-display text-lg font-black text-white sm:text-2xl">
            {displayTotal}
            <span className="text-sm font-bold text-cyan-300 sm:text-base"> W</span>
          </span>
          <span className="text-[9px] tracking-wider text-slate-400 uppercase sm:text-[11px]">
            sur {PSU_CAPACITY} W
          </span>
        </div>

        {/* Composants alimentés */}
        {rails.map((rail, i) => (
          <div
            key={rail.id}
            className="absolute flex flex-col items-start justify-center rounded-md border bg-black/30 px-2"
            style={{
              left: `${NODE.left}%`,
              top: `${NODE_CY[i] - NODE.height / 2}%`,
              width: `${NODE.width}%`,
              height: `${NODE.height}%`,
              borderColor: `${rail.color}66`,
            }}
          >
            <span
              className="text-[10px] font-bold text-white sm:text-xs"
              style={{ color: rail.color }}
            >
              {rail.label}
            </span>
            <span className="text-[8px] text-slate-400 sm:text-[10px]">{rail.sub}</span>
            <span className="text-[10px] font-bold text-slate-200 sm:text-xs" aria-live="polite">
              {rail.live} W
            </span>
          </div>
        ))}
      </div>

      {/* ── Jauge de capacité ── */}
      <div className="mt-5">
        <div className="flex items-end justify-between text-sm">
          <span className="font-bold text-white">
            {total} W tirés
            <span className="font-normal text-slate-400"> · {Math.round(pct)} %</span>
          </span>
          <span className="text-slate-400">
            Réserve : <span className="font-bold text-cyan-300">{headroom} W</span>
          </span>
        </div>
        <div
          className="mt-2 h-4 w-full overflow-hidden rounded-full border border-white/10 bg-white/5"
          role="meter"
          aria-valuenow={total}
          aria-valuemin={0}
          aria-valuemax={PSU_CAPACITY}
          aria-label="Puissance tirée sur la capacité de l'alimentation"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-400">
          Même en charge maximale, il reste une large marge : l’alim ne force jamais, reste froide
          et silencieuse, et encaisse les pics du GPU sans broncher.
        </p>
      </div>
    </div>
  );
}
