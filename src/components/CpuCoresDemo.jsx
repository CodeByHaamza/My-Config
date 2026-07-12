import { useEffect, useRef, useState } from 'react';
import { cpuWorkloads } from '../data/cpu.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Visualiseur des 16 cœurs façon moniteur d'activité : chaque cœur affiche
// une charge (%) qui converge vers un profil selon le scénario choisi, avec
// un léger bruit pour un rendu « vivant ». prefers-reduced-motion → charges
// statiques (pas d'animation par frame).
const CORES = 16;

function coreColor(load) {
  // Vert (repos) → orange → rose (pleine charge).
  if (load < 0.35) return '#22c55e';
  if (load < 0.7) return '#ff8c00';
  return '#ff0080';
}

export default function CpuCoresDemo() {
  const [workloadId, setWorkloadId] = useState('gaming');
  const workload = cpuWorkloads.find((w) => w.id === workloadId);
  const reducedMotion = usePrefersReducedMotion();

  const [loads, setLoads] = useState(() => workload.pattern.slice());
  const [gauges, setGauges] = useState(() => ({ temp: workload.temp, clock: workload.clock }));
  const loadsRef = useRef(loads);
  const gaugesRef = useRef(gauges);
  const targetRef = useRef(workload);

  useEffect(() => {
    targetRef.current = workload;
  }, [workload]);

  useEffect(() => {
    if (reducedMotion) {
      loadsRef.current = targetRef.current.pattern.slice();
      setLoads(targetRef.current.pattern.slice());
      setGauges({ temp: targetRef.current.temp, clock: targetRef.current.clock });
      return undefined;
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const wl = targetRef.current;
      const next = loadsRef.current.map((current, i) => {
        const target = wl.pattern[i];
        // Convergence douce vers la cible + bruit proportionnel à la charge.
        const noise = target > 0.02 ? (Math.random() - 0.5) * 0.12 * target : 0;
        const eased = current + (target + noise - current) * Math.min(dt * 6, 1);
        return Math.max(0, Math.min(1, eased));
      });
      loadsRef.current = next;
      setLoads(next);

      // Jauges : convergence douce vers la temp/fréquence du scénario.
      const g = gaugesRef.current;
      const k = Math.min(dt * 2.5, 1);
      const nextG = {
        temp: g.temp + (wl.temp - g.temp) * k + (Math.random() - 0.5) * 0.4,
        clock: g.clock + (wl.clock - g.clock) * k,
      };
      gaugesRef.current = nextG;
      setGauges(nextG);

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  const avg = Math.round((loads.reduce((sum, l) => sum + l, 0) / CORES) * 100);
  const tempColor = gauges.temp < 55 ? '#22c55e' : gauges.temp < 78 ? '#ff8c00' : '#ff0080';

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir un scénario de charge">
        {cpuWorkloads.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setWorkloadId(id)}
            aria-pressed={id === workloadId}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
              id === workloadId
                ? 'border-pink-500 bg-pink-500/15 text-pink-300'
                : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
        {workload.description}
      </p>

      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
        {loads.map((load, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-lg border border-white/10 bg-slate-950/60 p-2"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                C{i + 1}
              </span>
              <span className="font-mono text-xs font-bold text-slate-200">
                {Math.round(load * 100)}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full transition-[width] duration-100"
                style={{ width: `${load * 100}%`, backgroundColor: coreColor(load) }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3" aria-live="polite">
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5">
          <span className="text-sm font-semibold" style={{ color: 'var(--theme-text-muted)' }}>
            Charge moyenne
          </span>
          <span className="font-display text-xl font-black text-white">{avg}%</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5">
          <span className="text-sm font-semibold" style={{ color: 'var(--theme-text-muted)' }}>
            Température
          </span>
          <span className="font-display text-xl font-black" style={{ color: tempColor }}>
            {Math.round(gauges.temp)} °C
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5">
          <span className="text-sm font-semibold" style={{ color: 'var(--theme-text-muted)' }}>
            Fréquence
          </span>
          <span className="font-display text-xl font-black text-white">
            {gauges.clock.toFixed(1)} GHz
          </span>
        </div>
      </div>
    </div>
  );
}
