import { useState } from 'react';
import { memoryItems, RAM_TOTAL_MB } from '../data/ram.js';

// « Que tient-on dans 32 Go ? » — le visiteur active des applis, la jauge de
// 32 Go se remplit. Vulgarise la quantité de mémoire de façon ludique.
function formatGo(mb) {
  return (mb / 1024).toFixed(1).replace('.0', '');
}

export default function MemoryFillGauge() {
  // Windows est toujours là (essentiel), coché au départ.
  const [active, setActive] = useState(() => new Set(['windows']));

  const toggle = (item) => {
    if (item.essential) return;
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(item.id)) next.delete(item.id);
      else next.add(item.id);
      return next;
    });
  };

  const usedMb = memoryItems.filter((i) => active.has(i.id)).reduce((sum, i) => sum + i.mb, 0);
  const ratio = Math.min(usedMb / RAM_TOTAL_MB, 1);
  const overflow = usedMb > RAM_TOTAL_MB;
  const barColor = overflow ? '#ef4444' : ratio > 0.8 ? '#ff8c00' : '#22c55e';
  const freeMb = RAM_TOTAL_MB - usedMb;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Activer des applications">
        {memoryItems.map((item) => {
          const on = active.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item)}
              aria-pressed={on}
              disabled={item.essential}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors duration-200 disabled:cursor-default ${
                on
                  ? 'border-pink-500 bg-pink-500/15 text-pink-200'
                  : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {item.name}
              <span className="ml-1.5 text-xs opacity-70">{formatGo(item.mb)} Go</span>
            </button>
          );
        })}
      </div>

      {/* Jauge */}
      <div className="mt-5">
        <div className="mb-1.5 flex items-baseline justify-between text-sm">
          <span className="font-semibold" style={{ color: 'var(--theme-text-muted)' }}>
            Mémoire utilisée
          </span>
          <span className="font-display text-lg font-black text-white">
            {formatGo(usedMb)} / 32 Go
          </span>
        </div>
        <div className="h-5 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
          <div
            className="h-full rounded-full transition-[width,background-color] duration-300"
            style={{ width: `${ratio * 100}%`, backgroundColor: barColor }}
          />
        </div>
        <p
          className="mt-2 text-sm leading-relaxed"
          aria-live="polite"
          style={{ color: 'var(--theme-text-muted)' }}
        >
          {overflow ? (
            <span className="font-semibold text-red-400">
              Saturé ! Il faudrait plus de 32 Go — le PC ralentirait (il « swappe » sur le disque).
            </span>
          ) : (
            <>
              Il reste <strong className="text-teal-300">{formatGo(freeMb)} Go</strong> de libre. Tu
              peux tout faire tourner en même temps sans ralentir.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
