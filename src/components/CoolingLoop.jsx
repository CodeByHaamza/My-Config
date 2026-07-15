import { useEffect, useRef, useState } from 'react';
import { wcLoads } from '../data/watercooling.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Circuit de refroidissement interactif. Le liquide est simulé par des
// particules SVG (animateMotion) : chaudes (orange) du CPU vers le radiateur,
// refroidies (turquoise) au retour. Ventilateurs en animateTransform, vagues de
// chaleur au-dessus du CPU, air chaud expulsé au-dessus du radiateur. Le tout
// s'accélère avec la charge choisie. prefers-reduced-motion → schéma statique.

function tempColor(t) {
  if (t < 50) return '#22c55e';
  if (t < 75) return '#ff8c00';
  return '#ef4444';
}

// Tubes : aller chaud (CPU → radiateur, à droite) et retour froid (à gauche).
const HOT_PATH = 'M 252 252 L 330 252 Q 352 252 352 230 L 352 96 Q 352 74 332 74 L 318 74';
const COLD_PATH = 'M 122 74 L 108 74 Q 88 74 88 96 L 88 230 Q 88 252 110 252 L 188 252';
const PARTICLES = 7;

function LiquidParticles({ path, color, dur }) {
  return (
    <>
      {Array.from({ length: PARTICLES }, (_, i) => (
        <circle key={i} r="4" fill={color} opacity="0.95">
          <animateMotion
            dur={`${dur}s`}
            begin={`${-(dur / PARTICLES) * i}s`}
            repeatCount="indefinite"
            path={path}
          />
        </circle>
      ))}
    </>
  );
}

function Fan({ cx, cy, fanDur }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="20" fill="#0b1220" stroke="#334155" strokeWidth="1.5" />
      <g>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path
            key={a}
            d={`M ${cx} ${cy} Q ${cx + 13 * Math.cos(((a + 24) * Math.PI) / 180)} ${cy + 13 * Math.sin(((a + 24) * Math.PI) / 180)} ${cx + 17 * Math.cos((a * Math.PI) / 180)} ${cy + 17 * Math.sin((a * Math.PI) / 180)}`}
            stroke="#40e0d0"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        ))}
        <animateTransform
          attributeName="transform"
          type="rotate"
          from={`0 ${cx} ${cy}`}
          to={`360 ${cx} ${cy}`}
          dur={`${fanDur}s`}
          repeatCount="indefinite"
        />
      </g>
      <circle cx={cx} cy={cy} r="4.5" fill="#0f172a" stroke="#40e0d0" strokeWidth="1.5" />
    </g>
  );
}

export default function CoolingLoop() {
  const reducedMotion = usePrefersReducedMotion();
  const [loadId, setLoadId] = useState('gaming');
  const load = wcLoads.find((l) => l.id === loadId);

  const [temp, setTemp] = useState(load.cpuTemp);
  const tempRef = useRef(load.cpuTemp);
  const targetRef = useRef(load.cpuTemp);

  useEffect(() => {
    targetRef.current = load.cpuTemp;
  }, [load]);

  useEffect(() => {
    if (reducedMotion) {
      tempRef.current = targetRef.current;
      setTemp(targetRef.current);
      return undefined;
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const next = tempRef.current + (targetRef.current - tempRef.current) * Math.min(dt * 2.5, 1);
      tempRef.current = next;
      setTemp(next);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  const color = tempColor(temp);
  const flowDur = Math.max(1.6, 7000 / load.pump); // vitesse du liquide
  const fanDur = Math.max(0.5, 2000 / load.fan); // vitesse des ventilos
  const heat = Math.max(0, Math.min(1, (temp - 40) / 50)); // 0..1 pour les effets
  const gain = load.withoutWc - Math.round(temp);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir une charge">
        {wcLoads.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setLoadId(id)}
            aria-pressed={id === loadId}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
              id === loadId
                ? 'border-pink-500 bg-pink-500/15 text-pink-300'
                : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
        {load.description}
      </p>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {/* ── Schéma du circuit ── */}
        <div className="relative rounded-xl border border-white/10 bg-gradient-to-b from-slate-950/70 to-[#0a0f1a] p-2">
          <svg
            key={reducedMotion ? 'static' : loadId /* relance les anims SMIL au changement */}
            viewBox="0 0 440 310"
            className="w-full"
            role="img"
            aria-label="Schéma animé du circuit : le liquide chaud monte du processeur au radiateur, refroidit, puis redescend"
          >
            <defs>
              <linearGradient id="wc-hot" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
              <linearGradient id="wc-radiator-liquid" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#40e0d0" />
              </linearGradient>
            </defs>

            {/* Air chaud expulsé au-dessus du radiateur */}
            {!reducedMotion &&
              [130, 176, 220, 264, 310].map((x, i) => (
                <path
                  key={x}
                  d={`M ${x - 5} 26 L ${x} 20 L ${x + 5} 26`}
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0"
                >
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    from="0 10"
                    to="0 -14"
                    dur={`${fanDur * 2.2}s`}
                    begin={`${i * 0.25}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.8;0"
                    dur={`${fanDur * 2.2}s`}
                    begin={`${i * 0.25}s`}
                    repeatCount="indefinite"
                  />
                </path>
              ))}

            {/* Conduits (fond) */}
            <path
              d={HOT_PATH}
              fill="none"
              stroke="#1e293b"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d={COLD_PATH}
              fill="none"
              stroke="#1e293b"
              strokeWidth="13"
              strokeLinecap="round"
            />
            {/* Liquide dans les tubes */}
            <path
              d={HOT_PATH}
              fill="none"
              stroke="url(#wc-hot)"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d={COLD_PATH}
              fill="none"
              stroke="#40e0d0"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Particules de liquide */}
            {!reducedMotion && (
              <>
                <LiquidParticles path={HOT_PATH} color="#fb923c" dur={flowDur} />
                <LiquidParticles path={COLD_PATH} color="#40e0d0" dur={flowDur} />
              </>
            )}

            {/* Radiateur */}
            <rect
              x="112"
              y="46"
              width="216"
              height="56"
              rx="8"
              fill="#0d1526"
              stroke="#334155"
              strokeWidth="1.5"
            />
            {/* Liquide qui refroidit à l'intérieur */}
            <path
              d="M 318 74 L 122 74"
              stroke="url(#wc-radiator-liquid)"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.5"
            />
            {[...Array(12)].map((_, i) => (
              <line
                key={i}
                x1={126 + i * 17}
                y1="50"
                x2={126 + i * 17}
                y2="98"
                stroke="#1e293b"
                strokeWidth="2"
              />
            ))}
            <Fan cx={150} cy={74} fanDur={reducedMotion ? 0 : fanDur} />
            <Fan cx={220} cy={74} fanDur={reducedMotion ? 0 : fanDur} />
            <Fan cx={290} cy={74} fanDur={reducedMotion ? 0 : fanDur} />
            <text
              x="220"
              y="118"
              textAnchor="middle"
              className="fill-slate-500"
              fontSize="9"
              fontWeight="600"
              letterSpacing="2"
            >
              RADIATEUR 360 MM
            </text>

            {/* Vagues de chaleur au-dessus du CPU */}
            {!reducedMotion &&
              heat > 0.1 &&
              [196, 220, 244].map((x, i) => (
                <path
                  key={x}
                  d={`M ${x} 218 q 3 -5 0 -10 q -3 -5 0 -10`}
                  stroke={color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0"
                >
                  <animate
                    attributeName="opacity"
                    values={`0;${0.65 * heat};0`}
                    dur="1.6s"
                    begin={`${i * 0.4}s`}
                    repeatCount="indefinite"
                  />
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    from="0 6"
                    to="0 -8"
                    dur="1.6s"
                    begin={`${i * 0.4}s`}
                    repeatCount="indefinite"
                  />
                </path>
              ))}

            {/* Bloc pompe posé sur le CPU */}
            <rect x="168" y="278" width="104" height="14" rx="3" fill="#131c2c" stroke="#334155" />
            <text x="292" y="289" className="fill-slate-500" fontSize="8" fontWeight="600">
              CPU
            </text>
            <rect
              x="186"
              y="224"
              width="68"
              height="56"
              rx="10"
              fill="#0d1526"
              stroke={color}
              strokeWidth="2"
            >
              {!reducedMotion && (
                <animate
                  attributeName="stroke-opacity"
                  values="1;0.5;1"
                  dur={`${Math.max(0.8, flowDur / 2)}s`}
                  repeatCount="indefinite"
                />
              )}
            </rect>
            {/* Mini écran de la pompe */}
            <circle cx="220" cy="252" r="19" fill="#04070d" stroke={color} strokeWidth="1.5" />
            <text x="220" y="256" textAnchor="middle" fill={color} fontSize="13" fontWeight="bold">
              {Math.round(temp)}°
            </text>
          </svg>

          {/* Légende chaud / froid */}
          <div className="pointer-events-none absolute right-3 bottom-3 flex gap-3 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            <span>
              <span className="mr-1 inline-block h-2 w-2 rounded-full bg-orange-400" />
              chaud
            </span>
            <span>
              <span className="mr-1 inline-block h-2 w-2 rounded-full bg-teal-400" />
              refroidi
            </span>
          </div>
        </div>

        {/* ── Écran AMOLED + jauges ── */}
        <div className="flex flex-col justify-between gap-4">
          {/* Écran de la pompe, reproduit en grand */}
          <div className="flex items-center justify-center rounded-xl border border-white/10 bg-slate-950/50 py-4">
            <div
              className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 bg-[#04070d]"
              style={{ borderColor: color, boxShadow: `0 0 30px ${color}44, inset 0 0 24px #000` }}
              aria-live="polite"
            >
              <p className="text-[9px] font-bold tracking-[0.25em] text-slate-500 uppercase">CPU</p>
              <p className="font-display text-4xl font-black" style={{ color }}>
                {Math.round(temp)}°
              </p>
              <svg viewBox="0 0 60 12" className="mt-1 h-3 w-14" aria-hidden="true">
                <path
                  d="M 0 6 Q 7.5 0 15 6 T 30 6 T 45 6 T 60 6"
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  opacity="0.7"
                >
                  {!reducedMotion && (
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      from="-15 0"
                      to="0 0"
                      dur="1.2s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              </svg>
              <p className="mt-1 text-[8px] tracking-widest text-slate-600 uppercase">
                Écran AMOLED reproduit
              </p>
            </div>
          </div>

          {/* Jauges pompe / ventilateurs */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center">
              <p className="font-display text-lg font-black text-white">{load.pump}</p>
              <p className="text-[10px] tracking-wider text-slate-500 uppercase">RPM pompe</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center">
              <p className="font-display text-lg font-black text-white">{load.fan}</p>
              <p className="text-[10px] tracking-wider text-slate-500 uppercase">RPM ventilos</p>
            </div>
          </div>

          {/* Comparaison avec / sans */}
          <div
            className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3"
            aria-live="polite"
          >
            <p className="text-sm font-semibold" style={{ color: 'var(--theme-text-muted)' }}>
              Sans watercooling : <strong className="text-red-400">{load.withoutWc} °C</strong>
              {load.withoutWc >= 95 && ' — throttling !'}
            </p>
            <p className="font-display mt-1 text-2xl font-black text-teal-300">−{gain} °C</p>
          </div>
        </div>
      </div>
    </div>
  );
}
