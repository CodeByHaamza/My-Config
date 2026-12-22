import { useState } from 'react';
import { sceneOf } from '@/shared/gameMedia.js';

const SCENES = [1, 2, 3, 4, 5].map((i) => sceneOf('cyberpunk', i));
const LAYERS = [
  { id: 'visuel', label: 'Visuel', filter: 'none' },
  { id: 'thermique', label: 'Thermique', filter: 'url(#bd-heat)' },
  { id: 'contours', label: 'Contours', filter: 'url(#bd-edge)' },
];

// Un éditeur de braindance : on remonte le temps, et on change de calque.
export default function Braindance() {
  const [time, setTime] = useState(0);
  const [layer, setLayer] = useState(LAYERS[0]);
  const at = time * (SCENES.length - 1);

  return (
    <div>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id="bd-heat" colorInterpolationFilters="sRGB">
          <feColorMatrix values=".3 .6 .1 0 0 .3 .6 .1 0 0 .3 .6 .1 0 0 0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 .2 .9 1 1 1" />
            <feFuncG type="table" tableValues="0 0 .1 .55 .95 1" />
            <feFuncB type="table" tableValues=".25 .6 .4 0 .2 .9" />
          </feComponentTransfer>
        </filter>
        <filter id="bd-edge" colorInterpolationFilters="sRGB">
          <feColorMatrix values=".3 .6 .1 0 0 .3 .6 .1 0 0 .3 .6 .1 0 0 0 0 0 1 0" />
          <feConvolveMatrix
            order="3"
            kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
            preserveAlpha="true"
          />
          <feColorMatrix values="0 0 0 0 0 3 0 0 0 .02 3.4 0 0 0 .05 0 0 0 1 0" />
        </filter>
      </svg>
      <div className="cp-cut relative aspect-video overflow-hidden bg-black">
        {SCENES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === Math.round(at) ? 'Night City, capture officielle' : ''}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              filter: layer.filter,
              opacity: Math.max(0, 1 - Math.abs(at - i) * 1.4),
              transform: `scale(${1.04 + (at - i) * 0.12})`,
            }}
          />
        ))}
        <div className="cp-scan absolute inset-0" aria-hidden="true" />
        <div className="absolute top-4 right-5 text-right text-lg font-bold text-[#02d7f2] tabular-nums">
          00:{String(Math.round(time * 59)).padStart(2, '0')}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-6">
        <div className="flex gap-2" role="group" aria-label="Calque d’analyse">
          {LAYERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLayer(item)}
              aria-pressed={layer.id === item.id}
              className={`cp-cut-s cursor-pointer px-5 py-2.5 text-base font-bold ${
                layer.id === item.id ? 'bg-[#02d7f2] text-black' : 'bg-black text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.002"
          value={time}
          onChange={(event) => setTime(Number(event.target.value))}
          aria-label="Position dans l’enregistrement"
          className="cp-range min-w-60 flex-1"
        />
      </div>
    </div>
  );
}
