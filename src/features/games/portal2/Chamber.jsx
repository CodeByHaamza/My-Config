import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAMBERS, HALF, RADIUS, advance, aimPortal, createWorld } from './physics.js';

const COLORS = ['#7a5cff', '#1fcf8f'];
const NAMES = ['violet', 'vert'];

function drawPortal(ctx, portal, color, open, time) {
  ctx.save();
  ctx.translate(portal.x + portal.nx * 0.05, portal.y + portal.ny * 0.05);
  if (portal.ny) ctx.rotate(Math.PI / 2);
  ctx.shadowColor = color;
  ctx.shadowBlur = 24;
  ctx.fillStyle = open ? '#101418' : color;
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.14;
  ctx.beginPath();
  ctx.ellipse(0, 0, 0.2, HALF + Math.sin(time * 5) * 0.03, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function draw(ctx, world, trail, aim, time) {
  const { map, ball, portals, button } = world;
  const H = map.length;
  const W = map[0].length;
  ctx.fillStyle = '#e9edf0';
  ctx.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const tile = map[y][x];
      if (tile === '#') {
        ctx.fillStyle = '#39424a';
        ctx.fillRect(x, y, 1.01, 1.01);
        ctx.fillStyle = '#444e57';
        ctx.fillRect(x + 0.06, y + 0.06, 0.88, 0.88);
      } else if (tile === 'W') {
        ctx.fillStyle = '#b9c2c9';
        ctx.fillRect(x, y, 1.01, 1.01);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 0.05, y + 0.05, 0.9, 0.9);
      } else if (tile === '~') {
        const top = map[y - 1][x] !== '~' ? 0.15 + Math.sin(time * 2 + x) * 0.06 : 0;
        ctx.fillStyle = '#8a9a2b';
        ctx.fillRect(x, y + top, 1.01, 1.01 - top);
      }
    }
  ctx.fillStyle = '#39424a';
  ctx.fillRect(world.spawn.x - 0.7, 1, 1.4, 0.22);
  ctx.fillStyle = world.won ? '#1fcf8f' : '#e5483f';
  const down = world.rest > 0 || world.won;
  ctx.fillRect(button.x - 0.8, button.y + (down ? 0.42 : 0.32), 1.6, down ? 0.08 : 0.18);

  if (aim) drawPortal(ctx, aim, 'rgb(0 0 0 / 0.25)', false, time);
  portals.forEach((p, i) => p && drawPortal(ctx, p, COLORS[i], portals[0] && portals[1], time));

  trail.forEach(([x, y], i) => {
    ctx.fillStyle = `rgb(255 122 41 / ${(i / trail.length) * 0.35})`;
    ctx.beginPath();
    ctx.arc(x, y, RADIUS * (i / trail.length), 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#ff7a29';
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, RADIUS, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgb(255 255 255 / 0.55)';
  ctx.beginPath();
  ctx.arc(ball.x - 0.1, ball.y - 0.12, 0.12, 0, Math.PI * 2);
  ctx.fill();
}

export default function Chamber() {
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [won, setWon] = useState(false);
  const [color, setColor] = useState(0);
  const [refused, setRefused] = useState(false);
  const canvas = useRef(null);
  const world = useRef(null);
  const aim = useRef(null);
  const chamber = CHAMBERS[index];
  const size = useMemo(() => [chamber.map[0].length, chamber.map.length], [chamber]);

  useEffect(() => {
    world.current = createWorld(chamber);
    const el = canvas.current;
    const ctx = el.getContext?.('2d');
    if (!ctx) return undefined;
    const trail = [];
    let frame = 0;
    let last = performance.now();
    const loop = (now) => {
      const w = world.current;
      if (!w.won) advance(w, (now - last) / 1000);
      last = now;
      trail.push([w.ball.x, w.ball.y]);
      if (trail.length > 16) trail.shift();
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(el.clientWidth * ratio);
      if (el.width !== width) {
        el.width = width;
        el.height = Math.round((width * size[1]) / size[0]);
      }
      ctx.setTransform(width / size[0], 0, 0, width / size[0], 0, 0);
      draw(ctx, w, trail, aim.current, now / 1000);
      if (w.won) setWon(true);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [chamber, round, size]);

  const target = useCallback(
    (event, slot) => {
      const rect = canvas.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * size[0];
      const y = ((event.clientY - rect.top) / rect.height) * size[1];
      return aimPortal(world.current.runs, x, y, world.current.portals[1 - slot]);
    },
    [size],
  );

  const shoot = (event) => {
    event.preventDefault();
    const slot = event.button === 2 ? 1 : color;
    const portal = target(event, slot);
    setRefused(!portal);
    if (!portal) return;
    world.current.portals[slot] = portal;
    if (event.button !== 2) setColor(1 - slot);
  };

  const load = (next) => {
    setIndex(next);
    setRound((r) => r + 1);
    setWon(false);
    setColor(0);
    setRefused(false);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-3xl font-bold">
            Salle {index + 1}. {chamber.title}
          </p>
          <p className="mt-1 max-w-xl text-lg text-[#4a555e]">{chamber.hint}</p>
        </div>
        <div className="flex gap-2">
          {CHAMBERS.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              onClick={() => load(i)}
              aria-label={`Salle ${i + 1} : ${title}`}
              aria-pressed={i === index}
              className={`h-11 w-11 cursor-pointer text-lg font-bold ${i === index ? 'bg-[#22292f] text-white' : 'bg-white text-[#22292f]'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <div
        className="relative mx-auto"
        style={{ maxWidth: `calc((100vh - 13rem) * ${size[0] / size[1]})` }}
      >
        <canvas
          ref={canvas}
          className="block w-full cursor-crosshair touch-manipulation shadow-[0_30px_60px_rgb(40_60_80/0.25)]"
          style={{ aspectRatio: `${size[0]} / ${size[1]}` }}
          onPointerDown={shoot}
          onContextMenu={(event) => event.preventDefault()}
          onPointerMove={(event) => {
            aim.current = target(event, color);
          }}
          onPointerLeave={() => {
            aim.current = null;
          }}
          role="img"
          aria-label={`Salle d’essai : ${chamber.hint}`}
        />
        {won && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-white/85 text-center">
            <p className="text-4xl font-bold sm:text-6xl">Salle réussie</p>
            <button
              type="button"
              autoFocus
              onClick={() => load((index + 1) % CHAMBERS.length)}
              className="cursor-pointer bg-[#22292f] px-7 py-3 text-xl font-bold text-white hover:bg-[#ff7a29]"
            >
              {index + 1 < CHAMBERS.length ? 'Salle suivante' : 'Tout recommencer'}
            </button>
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4 text-lg">
        {NAMES.map((name, i) => (
          <button
            key={name}
            type="button"
            onClick={() => setColor(i)}
            aria-pressed={color === i}
            className="cursor-pointer border-4 bg-white px-4 py-2 font-bold"
            style={{ borderColor: color === i ? COLORS[i] : 'transparent' }}
          >
            Portail {name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => load(index)}
          className="cursor-pointer px-3 py-2 font-bold underline underline-offset-4"
        >
          Relancer la bille
        </button>
        <p className="text-[#4a555e]" aria-live="polite">
          {refused
            ? 'Les portails ne tiennent que sur les panneaux blancs.'
            : 'Clique sur un panneau blanc. Clic droit : portail vert.'}
        </p>
      </div>
    </div>
  );
}
