import { useEffect, useRef, useState } from 'react';
import { FIELD, FOCUS, TOTAL, VOLLEYS, fire, mark, newRange, stepRange } from './deadeye.js';
import { backdrop, bottle, cross, shards, shatter, sight } from './paint.js';

const MOVES = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

function verdict(broken) {
  if (broken === TOTAL) return 'Pas une ne touche le sol. On parlera de toi au saloon.';
  if (broken > TOTAL * 0.7) return 'Le shérif préfère que tu quittes la ville avant la nuit.';
  if (broken > TOTAL * 0.3) return 'Pas mal. Ton cheval, lui, a l’air déçu.';
  return 'Les bouteilles vont très bien, merci pour elles.';
}

export default function ShootingRange() {
  const [phase, setPhase] = useState('pret'); // pret, tir, fin
  const [hud, setHud] = useState({ volley: 0, broken: 0 });
  const [slow, setSlow] = useState(false);
  const canvas = useRef(null);
  const overlay = useRef(null); // croix et viseur : hors du sépia
  const gauge = useRef(null);
  const range = useRef(null);
  const aim = useRef({ x: 8, y: 4.5, on: false, keys: new Set() });

  const begin = () => {
    range.current = newRange(Math.floor(Math.random() * 1e9));
    setHud({ volley: 0, broken: 0 });
    setPhase('tir');
    canvas.current.focus({ preventScroll: true });
  };

  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    const { width } = canvas.current;
    ctx.setTransform(width / FIELD.w, 0, 0, width / FIELD.w, 0, 0);
    const top = overlay.current.getContext('2d');
    top.setTransform(width / FIELD.w, 0, 0, width / FIELD.w, 0, 0);
    top.clearRect(0, 0, FIELD.w, FIELD.h);
    if (phase !== 'tir') {
      backdrop(ctx);
      return undefined;
    }
    let frame = 0;
    let last = performance.now();
    let pieces = [];
    let flash = 0;
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const a = aim.current;
      const r = range.current;
      for (const key of a.keys) {
        a.x = Math.min(FIELD.w, Math.max(0, a.x + MOVES[key][0] * 9 * dt));
        a.y = Math.min(FIELD.h, Math.max(0, a.y + MOVES[key][1] * 9 * dt));
      }
      if (a.on) mark(r, a.x, a.y);
      const hits = stepRange(r, dt, a.on);
      for (const hit of hits) {
        pieces.push(...shatter(hit));
        flash = 1;
      }
      setSlow(Boolean(r.queue) || (a.on && r.focus > 0));
      setHud((h) =>
        h.volley === r.volley && h.broken === r.broken ? h : { volley: r.volley, broken: r.broken },
      );
      gauge.current.style.transform = `scaleX(${r.focus / FOCUS})`;

      ctx.save();
      ctx.translate((Math.random() - 0.5) * flash * 0.25, (Math.random() - 0.5) * flash * 0.25);
      backdrop(ctx);
      for (const b of r.bottles) if (b.state === 'vol' || b.state === 'marque') bottle(ctx, b);
      pieces = shards(ctx, pieces, dt);
      ctx.restore();
      ctx.fillStyle = `rgb(255 244 214 / ${flash * 0.45})`;
      ctx.fillRect(0, 0, FIELD.w, FIELD.h);
      flash = Math.max(0, flash - dt * 9);
      top.clearRect(0, 0, FIELD.w, FIELD.h);
      for (const b of r.bottles) if (b.state === 'marque') cross(top, b);
      sight(top, a);
      if (r.over && !pieces.length) setPhase('fin');
      else frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const point = (event) => {
    const rect = canvas.current.getBoundingClientRect();
    aim.current.x = ((event.clientX - rect.left) / rect.width) * FIELD.w;
    aim.current.y = ((event.clientY - rect.top) / rect.height) * FIELD.h;
  };
  const release = () => {
    if (!aim.current.on) return;
    aim.current.on = false;
    if (range.current) fire(range.current);
  };
  const onKey = (event) => {
    const down = event.type === 'keydown';
    if (MOVES[event.key]) aim.current.keys[down ? 'add' : 'delete'](event.key);
    else if (event.key === ' ') {
      if (down) aim.current.on = true;
      else release();
    } else return;
    event.preventDefault();
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4 text-2xl">
        <p>
          Volée {Math.min(hud.volley + 1, VOLLEYS.length)} / {VOLLEYS.length}
        </p>
        <p aria-live="polite">
          {hud.broken} / {TOTAL} bouteilles
        </p>
      </div>
      <div className="relative overflow-hidden border-8 border-black">
        <canvas
          ref={canvas}
          width="1600"
          height="900"
          tabIndex={0}
          role="application"
          aria-label="Stand de tir. Maintiens Espace pour ralentir le temps, vise avec les flèches, relâche pour tirer."
          className={`rd-field block aspect-video w-full touch-none select-none ${slow ? 'is-slow' : ''} ${phase === 'tir' ? 'cursor-none' : ''}`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            point(event);
            aim.current.on = true;
          }}
          onPointerMove={point}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={onKey}
          onKeyUp={onKey}
          onBlur={() => {
            aim.current.keys.clear();
            release();
          }}
        />
        <canvas
          ref={overlay}
          width="1600"
          height="900"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-black/70">
          <div ref={gauge} className="h-full origin-left bg-[#ffcf4a]" />
        </div>
        {phase !== 'tir' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 p-3 sm:gap-5 sm:p-6 text-center">
            <p className="max-w-2xl text-lg leading-snug text-[#f3e6c8] sm:text-4xl">
              {phase === 'fin'
                ? verdict(hud.broken)
                : 'Maintiens pour ralentir le temps, passe sur les bouteilles, relâche.'}
            </p>
            <button type="button" onClick={begin} className="rd-button">
              {phase === 'fin' ? 'Recharger' : 'Dégainer'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
