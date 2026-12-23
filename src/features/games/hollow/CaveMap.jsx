import { useEffect, useRef, useState } from 'react';
import { LIGHTS, cellOf, move, newCave, onBench, rest } from './cave.js';
import { HEIGHT, TILE, WIDTH, center, paint, paintCave } from './paint.js';

const KEYS = {
  ArrowLeft: [-1, 0],
  KeyA: [-1, 0],
  ArrowRight: [1, 0],
  KeyD: [1, 0],
  ArrowUp: [0, -1],
  KeyW: [0, -1],
  ArrowDown: [0, 1],
  KeyS: [0, 1],
};
const PACE = 0.13;
// Au téléphone, la grotte est plus large que l'écran : la vue suit la lampe.
const VIEW = HEIGHT / WIDTH;
const camera = (x) => Math.min(1 - VIEW, Math.max(0, x / WIDTH - VIEW / 2));

export default function CaveMap() {
  const [first] = useState(() => newCave(39));
  const [round, setRound] = useState(0);
  const [hud, setHud] = useState({ taken: 0, bench: true, drawn: 0, done: false });
  const cave = useRef(first);
  const canvas = useRef(null);
  const held = useRef([]);
  const target = useRef(null);

  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    const layer = document.createElement('canvas');
    layer.width = WIDTH;
    layer.height = HEIGHT;
    const lit = layer.getContext('2d');
    const rock = paintCave(cave.current.open);
    let at = center(cave.current.at);
    let frame = 0;
    let last = performance.now();
    let wait = 0;

    // Au doigt : on va vers le pointeur, d'abord sur l'axe le plus long.
    const wish = () => {
      if (held.current.length) return [KEYS[held.current.at(-1)]];
      if (!target.current) return [];
      const [x, y] = cellOf(cave.current.at);
      const dx = target.current[0] / TILE - x - 0.5;
      const dy = target.current[1] / TILE - y - 0.5;
      const steps = [];
      if (Math.abs(dx) > 0.5) steps.push([Math.sign(dx), 0]);
      if (Math.abs(dy) > 0.5) steps.push([0, Math.sign(dy)]);
      return Math.abs(dy) > Math.abs(dx) ? steps.reverse() : steps;
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      wait -= dt;
      if (wait <= 0 && wish().some(([dx, dy]) => move(cave.current, dx, dy))) {
        wait = PACE;
        const c = cave.current;
        const bench = onBench(c);
        setHud((h) =>
          h.taken === c.taken.length && h.bench === bench
            ? h
            : { ...h, taken: c.taken.length, bench },
        );
      }
      const goal = center(cave.current.at);
      const ease = 1 - Math.exp(-dt * 14);
      at = at.map((v, i) => v + (goal[i] - v) * ease);
      paint(ctx, lit, rock, cave.current, at, now / 1000);
      canvas.current.style.setProperty('--cam', `${-camera(at[0]) * 100}%`);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [round]);

  const sit = () => {
    const c = cave.current;
    if (rest(c)) setHud((h) => ({ ...h, drawn: c.drawn.size, done: c.done }));
  };
  const again = () => {
    cave.current = newCave(Math.floor(Math.random() * 1e9));
    setHud({ taken: 0, bench: true, drawn: 0, done: false });
    setRound((r) => r + 1);
    canvas.current.focus({ preventScroll: true });
  };
  const onKeyDown = (event) => {
    if (event.code === 'Space' || event.code === 'Enter') sit();
    else if (KEYS[event.code])
      held.current = [...held.current.filter((k) => k !== event.code), event.code];
    else return;
    event.preventDefault();
  };
  const point = (event) => {
    const rect = canvas.current.getBoundingClientRect();
    target.current = [
      ((event.clientX - rect.left) / rect.width) * WIDTH,
      ((event.clientY - rect.top) / rect.height) * HEIGHT,
    ];
  };
  const stop = () => {
    held.current = [];
    target.current = null;
  };

  let hint = 'Cinq lueurs se cachent dans le noir. Flèches, ZQSD, ou garde le doigt appuyé.';
  if (hud.done) hint = 'La carte est complète. Tu peux dormir.';
  else if (hud.bench && hud.taken) hint = 'Un banc. Assieds-toi : ce que tu as vu sera dessiné.';
  else if (hud.taken === LIGHTS) hint = 'Toutes les lueurs sont là. Retrouve un banc.';

  return (
    <div>
      <div className="aspect-square overflow-hidden sm:aspect-auto">
        <canvas
          ref={canvas}
          width={WIDTH}
          height={HEIGHT}
          tabIndex={0}
          role="application"
          aria-label="Grotte dans le noir. Flèches pour avancer, Espace pour s’asseoir sur un banc."
          className="hk-cave block h-full w-auto max-w-none touch-none select-none max-sm:translate-x-(--cam) sm:h-auto sm:w-full"
          onKeyDown={onKeyDown}
          onKeyUp={(event) => {
            held.current = held.current.filter((k) => k !== event.code);
          }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            point(event);
          }}
          onPointerMove={(event) => target.current && point(event)}
          onPointerUp={stop}
          onPointerCancel={stop}
          onBlur={stop}
        />
      </div>
      <div className="mt-6 flex min-h-16 flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <p className="max-w-2xl text-xl leading-snug" aria-live="polite">
          {hint}
        </p>
        <div className="flex items-center gap-8">
          <p className="text-3xl" aria-label={`${hud.taken} lueurs sur ${LIGHTS}`}>
            {hud.taken} / {LIGHTS}
          </p>
          <button
            type="button"
            onClick={hud.done ? again : sit}
            disabled={!hud.bench}
            className="hk-button"
          >
            {hud.done ? 'Une autre grotte' : 'S’asseoir'}
          </button>
        </div>
      </div>
    </div>
  );
}
