import { useState } from 'react';
import { fanModes, dbReferences } from '../data/caseData.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Piste « flux d'air » : vue en coupe du boîtier. L'air frais entre par les
// ventilos de façade (droite), traverse GPU et CPU, et l'air chaud ressort en
// haut/arrière. Un mode de ventilation (Silencieux / Équilibré / Performance)
// change en direct le régime des ventilos, le bruit (dB) et les températures.
// 100 % CSS/SVG. prefers-reduced-motion → tout statique.

const DB_MAX = 45;

function tempColor(t) {
  if (t >= 70) return '#f43f5e';
  if (t >= 62) return '#f59e0b';
  return '#22c55e';
}

// Trajets d'air : de la façade (droite) vers les sorties haut/arrière (gauche).
const STREAMS = [
  'M 96 24 C 70 24, 55 18, 30 12',
  'M 96 44 C 68 44, 50 42, 22 30',
  'M 96 64 C 70 64, 48 66, 20 58',
];

export default function AirflowSim() {
  const reducedMotion = usePrefersReducedMotion();
  const [modeId, setModeId] = useState('balanced');
  const mode = fanModes.find((m) => m.id === modeId) ?? fanModes[1];

  const streamDur = 3.4 - ((mode.rpm - 600) / 1000) * 2; // plus de tours = air plus rapide
  const fanDur = 2600 / mode.rpm; // s par tour

  return (
    <div>
      {/* Sélecteur de mode */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Mode de ventilation">
        {fanModes.map((m) => {
          const active = m.id === modeId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeId(m.id)}
              aria-pressed={active}
              className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold transition-colors duration-200 ${
                active
                  ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
              }`}
            >
              {m.label}
            </button>
          );
        })}
        <p className="flex items-center text-xs text-slate-400">{mode.note}</p>
      </div>

      {/* Schéma en coupe */}
      <div
        className="relative mt-5 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-slate-950/70 to-[#0a0f1a]"
        style={{ aspectRatio: '16 / 9' }}
      >
        <svg
          viewBox="0 0 100 75"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Flux d'air (cyan = frais → violet = chaud en sortie) */}
          <defs>
            <linearGradient id="airflow-grad" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <g key={modeId}>
            {STREAMS.map((path, i) => (
              <g key={i}>
                <path
                  d={path}
                  fill="none"
                  stroke="url(#airflow-grad)"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
                {!reducedMotion &&
                  [0, 1, 2].map((k) => (
                    <circle key={k} r="1" fill={k < 2 ? '#22d3ee' : '#a855f7'}>
                      <animateMotion
                        dur={`${streamDur}s`}
                        begin={`${(streamDur / 3) * k + i * 0.2}s`}
                        repeatCount="indefinite"
                        path={path}
                        keyPoints="0;1"
                        keyTimes="0;1"
                      />
                    </circle>
                  ))}
              </g>
            ))}
          </g>
        </svg>

        {/* Sortie d'air chaud (haut-gauche) */}
        <div
          className="absolute top-[6%] left-[6%] rounded border border-purple-400/30 bg-purple-400/5 px-2 py-1 text-[9px] font-bold text-purple-300 sm:text-[11px]"
          aria-hidden="true"
        >
          ↑ air chaud
        </div>

        {/* GPU (source de chaleur) */}
        <div
          className="absolute flex items-center justify-center rounded-md border-2"
          style={{
            left: '14%',
            top: '58%',
            width: '52%',
            height: '16%',
            borderColor: tempColor(mode.gpuTemp),
            backgroundColor: `${tempColor(mode.gpuTemp)}22`,
            boxShadow: `0 0 18px ${tempColor(mode.gpuTemp)}55`,
          }}
        >
          <span className="text-[10px] font-bold text-white sm:text-xs">
            GPU · <span style={{ color: tempColor(mode.gpuTemp) }}>{mode.gpuTemp}°C</span>
          </span>
        </div>

        {/* CPU (source de chaleur) */}
        <div
          className="absolute flex items-center justify-center rounded-md border-2"
          style={{
            left: '30%',
            top: '30%',
            width: '20%',
            height: '18%',
            borderColor: tempColor(mode.cpuTemp),
            backgroundColor: `${tempColor(mode.cpuTemp)}22`,
            boxShadow: `0 0 18px ${tempColor(mode.cpuTemp)}55`,
          }}
        >
          <span className="text-[10px] font-bold text-white sm:text-xs">
            CPU · <span style={{ color: tempColor(mode.cpuTemp) }}>{mode.cpuTemp}°C</span>
          </span>
        </div>

        {/* Ventilateurs de façade (intake, à droite) */}
        {[18, 45, 72].map((cy, i) => (
          <div
            key={i}
            className="absolute right-[3%] flex items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/5"
            style={{ top: `${cy - 12}%`, height: '24%', aspectRatio: '1 / 1' }}
            aria-hidden="true"
          >
            <div
              className="h-[72%] w-[72%] rounded-full border-2 border-cyan-400/40"
              style={{
                animation: reducedMotion ? undefined : `case-fan-spin ${fanDur}s linear infinite`,
              }}
            >
              <div className="mx-auto mt-[6%] h-[44%] w-[9%] rounded-full bg-cyan-300/50" />
            </div>
          </div>
        ))}

        <p className="pointer-events-none absolute right-3 bottom-2 text-[9px] font-bold tracking-widest text-cyan-300/70 uppercase sm:text-[10px]">
          façade → intake
        </p>
      </div>

      {/* Sonomètre + régime */}
      <div className="mt-5 grid gap-5 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-end justify-between text-sm">
            <span className="font-bold text-white">
              Niveau sonore · <span className="text-cyan-300">{mode.db} dB</span>
            </span>
            <span className="text-xs text-slate-400">{mode.rpm} tr/min</span>
          </div>
          <div className="relative mt-2 h-3 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400 transition-[width] duration-500 ease-out"
              style={{ width: `${(mode.db / DB_MAX) * 100}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            {dbReferences.map((r) => (
              <span key={r.db}>
                {r.db} dB · {r.label}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm">
          <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">Températures</p>
          <div className="mt-2 flex gap-4">
            <span className="font-bold" style={{ color: tempColor(mode.cpuTemp) }}>
              CPU {mode.cpuTemp}°C
            </span>
            <span className="font-bold" style={{ color: tempColor(mode.gpuTemp) }}>
              GPU {mode.gpuTemp}°C
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Plus les ventilos tournent vite, plus l’air frais arrive — et plus les températures
            baissent, au prix de quelques décibels.
          </p>
        </div>
      </div>
    </div>
  );
}
