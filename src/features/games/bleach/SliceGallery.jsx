import { useRef, useState } from 'react';
import { sceneOf } from '@/shared/gameMedia.js';
import { sliceRect, toClipPath } from './slice.js';

const SCENES = Array.from({ length: 9 }, (_, i) => sceneOf('bleach', i + 1));

// Chaque trait tranche vraiment l'image, là où il passe. Neuf images, neuf âmes.
export default function SliceGallery() {
  const box = useRef(null);
  const [index, setIndex] = useState(0);
  const [cut, setCut] = useState(null);
  const [line, setLine] = useState(null);
  const left = SCENES.length - index;

  const at = (event) => {
    const rect = box.current.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  };

  const slash = (a, b) => {
    const { clientWidth: w, clientHeight: h } = box.current;
    const { halves, normal } = sliceRect(w, h, a, b);
    if (halves.some((half) => half.length < 3)) return;
    setCut({ id: index, halves: halves.map(toClipPath), normal, src: SCENES[index], a, b });
    setIndex((i) => i + 1);
  };

  const up = (event) => {
    if (!line) return;
    const end = at(event);
    if (Math.hypot(end[0] - line.a[0], end[1] - line.a[1]) > 60) slash(line.a, end);
    setLine(null);
  };

  const random = () => {
    const { clientWidth: w, clientHeight: h } = box.current;
    const tilt = (Math.random() - 0.5) * h * 0.9;
    slash([0, h / 2 - tilt], [w, h / 2 + tilt]);
  };

  return (
    <div>
      <div
        ref={box}
        className="relative aspect-video max-h-[80vh] w-full cursor-crosshair touch-none overflow-hidden bg-white select-none"
        onPointerDown={(event) => {
          if (left === 0) return;
          event.currentTarget.setPointerCapture?.(event.pointerId);
          const a = at(event);
          setLine({ a, b: a });
        }}
        onPointerMove={(event) => line && setLine({ ...line, b: at(event) })}
        onPointerUp={up}
        onPointerCancel={() => setLine(null)}
      >
        {index < SCENES.length ? (
          <img
            src={SCENES[index]}
            alt="Bleach Rebirth of Souls, capture officielle"
            draggable="false"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center text-black">
            <p className="text-6xl sm:text-9xl">Terminé</p>
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => {
                setIndex(0);
                setCut(null);
              }}
              className="cursor-pointer bg-black px-8 py-3 text-2xl text-white hover:bg-[#e3120b]"
            >
              Rengainer et recommencer
            </button>
          </div>
        )}
        {cut && (
          <div key={cut.id} className="pointer-events-none absolute inset-0" aria-hidden="true">
            {cut.halves.map((clip, i) => (
              <img
                key={clip}
                src={cut.src}
                alt=""
                className="bl-half absolute inset-0 h-full w-full object-cover"
                style={{
                  clipPath: clip,
                  '--dx': `${cut.normal[0] * (i ? -70 : 70)}%`,
                  '--dy': `${cut.normal[1] * (i ? -110 : 110)}%`,
                  '--turn': `${i ? -7 : 7}deg`,
                }}
              />
            ))}
            <svg className="bl-flash absolute inset-0 h-full w-full">
              <line x1={cut.a[0]} y1={cut.a[1]} x2={cut.b[0]} y2={cut.b[1]} />
            </svg>
          </div>
        )}
        {line && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <line
              x1={line.a[0]}
              y1={line.a[1]}
              x2={line.b[0]}
              y2={line.b[1]}
              stroke="#fff"
              strokeWidth="5"
            />
            <line
              x1={line.a[0]}
              y1={line.a[1]}
              x2={line.b[0]}
              y2={line.b[1]}
              stroke="#e3120b"
              strokeWidth="2"
            />
          </svg>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-5">
        <p className="flex items-baseline gap-4 text-2xl" aria-live="polite">
          <span key={left} className="bl-count text-7xl text-[#e3120b]">
            {left}
          </span>
          {left > 1 ? 'images à trancher' : left ? 'dernière image' : 'il ne reste rien'}
        </p>
        <button
          type="button"
          onClick={random}
          disabled={left === 0}
          className="cursor-pointer border-4 border-white px-7 py-2.5 text-2xl hover:bg-white hover:text-black disabled:opacity-30"
        >
          Trancher
        </button>
      </div>
    </div>
  );
}
