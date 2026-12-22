import { useState } from 'react';
import { vcacheLayers } from '@/features/hardware/data/cpu.js';

// Coupe interactive du processeur X3D : chaque couche est survolable/cliquable,
// son explication s'affiche à côté. La couche 3D V-Cache (signature) est mise
// en avant et pulse pour attirer l'œil.
export default function CpuVCacheDiagram() {
  const [activeId, setActiveId] = useState('vcache');
  const active = vcacheLayers.find((l) => l.id === activeId);

  return (
    <div className="grid gap-6 md:grid-cols-2 md:items-center">
      {/* Empilement des couches */}
      <div className="flex flex-col gap-1.5" role="list" aria-label="Couches du processeur">
        {vcacheLayers.map((layer) => {
          const isActive = layer.id === activeId;
          return (
            <button
              key={layer.id}
              type="button"
              role="listitem"
              onClick={() => setActiveId(layer.id)}
              onMouseEnter={() => setActiveId(layer.id)}
              aria-pressed={isActive}
              className={`relative cursor-pointer rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                layer.highlight
                  ? 'border-accent/60 text-accent-soft'
                  : 'border-white/10 text-slate-200'
              } ${isActive ? 'scale-[1.02]' : 'hover:border-white/30'}`}
              style={{
                background: layer.highlight
                  ? 'linear-gradient(90deg, var(--accent-glow), rgba(138,43,226,0.18))'
                  : 'rgba(255,255,255,0.03)',
                boxShadow:
                  layer.highlight && isActive
                    ? '0 0 24px var(--accent-glow)'
                    : layer.highlight
                      ? '0 0 14px var(--accent-glow)'
                      : 'none',
              }}
            >
              <span className="flex items-center justify-between">
                {layer.label}
                {layer.highlight && (
                  <span className="rounded-full bg-accent/30 px-2 py-0.5 text-xs font-bold tracking-wider text-accent-soft uppercase">
                    Signature X3D
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Explication de la couche active */}
      <div
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
        aria-live="polite"
      >
        <p className="font-display text-lg font-bold text-white">{active.label}</p>
        <p className="mt-2 leading-relaxed text-muted">{active.desc}</p>
      </div>
    </div>
  );
}
