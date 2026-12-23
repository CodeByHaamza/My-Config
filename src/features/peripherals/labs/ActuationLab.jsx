import { useEffect, useRef, useState } from 'react';
import { decimal } from '@/shared/lib/format.js';

const TRAVEL = 3.5; // course totale, en mm

export default function ActuationLab() {
  const [point, setPoint] = useState(1.2);
  const [count, setCount] = useState(0);
  const [held, setHeld] = useState(false);
  const cap = useRef(null);
  const readout = useRef(null);
  const live = useRef({ depth: 0, held: false, armed: true, point });

  useEffect(() => {
    live.current.held = held;
    live.current.point = point;
  }, [held, point]);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now) => {
      const s = live.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Descente volontairement lente, pour voir passer le point de déclenchement.
      s.depth = s.held ? Math.min(TRAVEL, s.depth + dt * 2.4) : Math.max(0, s.depth - dt * 14);
      if (s.armed && s.depth >= s.point) {
        s.armed = false;
        setCount((n) => n + 1);
      } else if (!s.armed && s.depth < s.point - 0.1) {
        s.armed = true;
      }
      if (cap.current) {
        cap.current.style.transform = `translateY(${(s.depth / TRAVEL) * 90}px)`;
        cap.current.style.background = s.armed ? '#23262d' : 'var(--accent)';
        cap.current.style.color = s.armed ? '#fff' : 'var(--ink)';
        readout.current.textContent = `${decimal(s.depth, 2)} mm`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const hold = {
    onPointerDown: (event) => {
      event.currentTarget.setPointerCapture?.(event.pointerId);
      setHeld(true);
    },
    onPointerUp: () => setHeld(false),
    onPointerCancel: () => setHeld(false),
    onKeyDown: (event) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        setHeld(true);
      }
    },
    onKeyUp: () => setHeld(false),
    onBlur: () => setHeld(false),
  };

  return (
    <div className="grid items-center gap-10 bg-panel p-6 sm:p-10 md:grid-cols-2">
      <div className="relative mx-auto h-72 w-72">
        <button
          type="button"
          {...hold}
          aria-label="Touche à enfoncer (maintenir)"
          className="absolute inset-x-10 top-0 z-10 h-36 cursor-pointer touch-none select-none"
        >
          <span
            ref={cap}
            className="font-display flex h-36 w-full items-center justify-center rounded-xl text-5xl shadow-[inset_0_-14px_0_rgb(0_0_0/0.35)]"
          >
            H
          </span>
        </button>
        <div className="absolute inset-x-4 bottom-0 h-36 rounded-b-xl border-x-2 border-b-2 border-white/15 bg-black/40" />
        <div
          className="absolute right-0 left-0 z-20 border-t-2 border-dashed border-accent"
          style={{ top: `${144 + (point / TRAVEL) * 90}px` }}
        >
          <span className="font-tech absolute -top-7 right-0 bg-ink px-1.5 text-sm text-accent">
            {decimal(point, 1)} mm
          </span>
        </div>
      </div>
      <div>
        <label className="block text-sm font-bold text-white" htmlFor="actuation">
          Point de déclenchement
        </label>
        <input
          id="actuation"
          type="range"
          min="0.1"
          max="3.4"
          step="0.1"
          value={point}
          onChange={(event) => setPoint(Number(event.target.value))}
          className="mt-3 w-full accent-(--accent)"
        />
        <p className="mt-6 text-muted">
          Profondeur{' '}
          <span ref={readout} className="font-tech text-xl font-bold text-white">
            0,00 mm
          </span>
        </p>
        <p className="mt-2 text-muted">
          Frappes envoyées au PC{' '}
          <span className="font-tech text-xl font-bold text-white" aria-live="polite">
            {count}
          </span>
        </p>
        <p className="mt-6 leading-relaxed text-muted">
          {point < 0.6
            ? 'Ultra sensible : il suffit de poser le doigt. Parfait pour réagir, terrible pour écrire.'
            : point > 2.4
              ? 'Presque au fond : plus aucune faute de frappe, mais chaque appui se mérite.'
              : 'Un réglage d’usage courant : assez court pour jouer, assez long pour ne pas se tromper.'}
        </p>
      </div>
    </div>
  );
}
