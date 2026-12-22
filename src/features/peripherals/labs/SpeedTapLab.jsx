import { useEffect, useRef, useState } from 'react';
import { resolveDirection } from './speedTap.js';

const KEYS = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right' };

export default function SpeedTapLab() {
  const [speedTap, setSpeedTap] = useState(true);
  const [order, setOrder] = useState([]);
  const box = useRef(null);
  const hero = useRef(null);
  const live = useRef({ x: 0.5, v: 0, direction: 0 });
  const direction = resolveDirection(order, speedTap);

  useEffect(() => {
    live.current.direction = direction;
  }, [direction]);

  const press = (side) => setOrder((list) => (list.includes(side) ? list : [...list, side]));
  const release = (side) => setOrder((list) => list.filter((s) => s !== side));

  useEffect(() => {
    const near = () => {
      const rect = box.current?.getBoundingClientRect();
      return rect && rect.top < window.innerHeight && rect.bottom > 0;
    };
    const down = (event) => {
      const side = KEYS[event.code];
      if (side && !event.repeat && near()) press(side);
    };
    const up = (event) => KEYS[event.code] && release(KEYS[event.code]);
    const clear = () => setOrder([]);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now) => {
      const s = live.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      s.v += (s.direction * 0.75 - s.v) * Math.min(1, dt * 14);
      s.x = Math.min(0.96, Math.max(0.04, s.x + s.v * dt));
      if (hero.current) {
        hero.current.style.left = `${s.x * 100}%`;
        hero.current.style.transform = `translateX(-50%) skewX(${s.v * -26}deg)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={box} className="bg-panel p-6 sm:p-10">
      <div className="relative h-44 overflow-hidden border-b-2 border-white/20 [background:repeating-linear-gradient(90deg,transparent_0_9%,rgb(255_255_255/0.05)_9%_10%)]">
        <span ref={hero} className="absolute bottom-0 block h-24 w-12 rounded-t-full bg-accent" />
        {order.length === 2 && !speedTap && (
          <span className="absolute top-4 left-1/2 -translate-x-1/2 font-bold text-white">
            Les deux touches s’annulent
          </span>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
        <div className="flex gap-3">
          {[
            ['left', 'Q', 'Aller à gauche'],
            ['right', 'D', 'Aller à droite'],
          ].map(([side, letter, label]) => (
            <button
              key={side}
              type="button"
              aria-label={label}
              onPointerDown={() => press(side)}
              onPointerUp={() => release(side)}
              onPointerLeave={() => release(side)}
              onPointerCancel={() => release(side)}
              className={`font-display h-16 w-16 cursor-pointer touch-none rounded-lg text-2xl transition-colors select-none ${order.includes(side) ? 'bg-accent text-ink' : 'bg-white/10 text-white'}`}
            >
              {letter}
            </button>
          ))}
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={speedTap}
          onClick={() => setSpeedTap((on) => !on)}
          className="flex cursor-pointer items-center gap-3 font-bold text-white"
        >
          Speed Tap
          <span
            className={`flex h-7 w-13 items-center rounded-full p-1 transition-colors ${speedTap ? 'bg-accent' : 'bg-white/20'}`}
          >
            <span
              className={`h-5 w-5 rounded-full bg-ink transition-transform ${speedTap ? 'translate-x-6' : ''}`}
            />
          </span>
        </button>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        À la souris on ne peut tenir qu’un bouton : utilise les touches Q et D, ou les flèches.
        Certains jeux en ligne interdisent cette fonction en compétition.
      </p>
    </div>
  );
}
