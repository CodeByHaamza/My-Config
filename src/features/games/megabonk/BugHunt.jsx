import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { DURATION, newGame, upgrade } from './horde.js';

const Arena = lazy(() => import('./Arena.jsx'));
const KEYS = {
  ArrowUp: [0, -1],
  KeyW: [0, -1],
  ArrowDown: [0, 1],
  KeyS: [0, 1],
  ArrowLeft: [-1, 0],
  KeyA: [-1, 0],
  ArrowRight: [1, 0],
  KeyD: [1, 0],
};

export default function BugHunt() {
  const [round, setRound] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hud, setHud] = useState(null);
  const game = useRef(null);
  const input = useRef({ x: 0, z: 0 });
  const keys = useRef(new Set());
  const stick = useRef(null);

  const read = useCallback(() => {
    let x = 0;
    let z = 0;
    for (const code of keys.current) {
      x += KEYS[code][0];
      z += KEYS[code][1];
    }
    const length = Math.hypot(x, z) || 1;
    input.current = { x: x / length, z: z / length };
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const held = keys.current;
    const down = (event) => {
      if (!KEYS[event.code] || event.target.closest?.('input, textarea')) return;
      event.preventDefault();
      held.add(event.code);
      read();
    };
    const up = (event) => {
      held.delete(event.code);
      read();
    };
    const clear = () => {
      held.clear();
      read();
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    return () => {
      clear();
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
    };
  }, [playing, read]);

  // L'affichage React ne suit le jeu que dix fois par seconde.
  const tick = useCallback((g) => {
    const stamp = `${Math.floor(g.time * 10)}|${g.over}|${g.choices?.length ?? 0}`;
    setHud((h) =>
      h?.stamp === stamp
        ? h
        : {
            stamp,
            time: g.time,
            hp: g.hp,
            xp: g.xp / g.need,
            level: g.level,
            kills: g.kills,
            choices: g.choices,
            over: g.over,
          },
    );
    if (g.over) setPlaying(false);
  }, []);

  const begin = () => {
    game.current = newGame(Math.floor(Math.random() * 1e9));
    setHud(null);
    setRound((r) => r + 1);
    setPlaying(true);
  };

  const drag = {
    onPointerDown: (event) => {
      if (event.target.closest('button')) return;
      event.currentTarget.setPointerCapture?.(event.pointerId);
      stick.current = [event.clientX, event.clientY];
    },
    onPointerMove: (event) => {
      if (!stick.current) return;
      const x = (event.clientX - stick.current[0]) / 60;
      const z = (event.clientY - stick.current[1]) / 60;
      const length = Math.max(1, Math.hypot(x, z));
      input.current = { x: x / length, z: z / length };
    },
    onPointerUp: () => {
      stick.current = null;
      read();
    },
    onPointerCancel: () => {
      stick.current = null;
      read();
    },
  };
  const left = Math.max(0, Math.ceil(DURATION - (hud?.time ?? 0)));

  return (
    <div
      className="relative h-[78vh] min-h-[28rem] touch-none overflow-hidden rounded-3xl border-8 border-black bg-[#f3a35a] select-none"
      {...drag}
    >
      {round > 0 && (
        <Suspense fallback={null}>
          <Arena key={round} game={game} input={input} onTick={tick} />
        </Suspense>
      )}
      {hud && (
        <div className="pointer-events-none absolute inset-x-4 top-4 text-white">
          <div className="h-4 overflow-hidden rounded-full bg-black/60">
            <div className="h-full bg-[#59e6ff]" style={{ width: `${hud.xp * 100}%` }} />
          </div>
          <div className="mb-text mt-2 flex justify-between text-3xl">
            <span>Niveau {hud.level}</span>
            <span className="text-5xl">{left}</span>
            <span>{hud.kills} bugs</span>
          </div>
          <div className="mx-auto mt-1 h-5 w-56 overflow-hidden rounded-full border-4 border-black bg-black">
            <div className="h-full bg-[#e8322e]" style={{ width: `${hud.hp}%` }} />
          </div>
        </div>
      )}
      {hud?.choices && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black/70 p-5">
          <p className="mb-text text-5xl text-white">Niveau {hud.level}</p>
          <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
            {hud.choices.map((choice, i) => (
              <button
                key={choice.id}
                type="button"
                autoFocus={i === 0}
                onClick={() => upgrade(game.current, choice.id)}
                className="cursor-pointer rounded-2xl border-4 border-black bg-[#ffd23d] p-5 text-left text-black transition-transform hover:-translate-y-2 hover:rotate-1"
              >
                <span className="block text-2xl">{choice.name}</span>
                <span className="mt-1 block font-sans text-base leading-snug">{choice.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {!playing && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/45 p-6 text-center">
          <p className="mb-text max-w-2xl text-5xl text-white sm:text-6xl" aria-live="polite">
            {hud?.over === 'win'
              ? `Zéro crash. ${hud.kills} bugs écrasés.`
              : hud?.over === 'lose'
                ? `Écran bleu après ${Math.floor(hud.time)} s.`
                : 'Tiens 90 secondes'}
          </p>
          <button
            type="button"
            onClick={begin}
            className="cursor-pointer rounded-2xl border-4 border-black bg-[#ff8a1f] px-10 py-4 text-3xl text-black transition-transform hover:scale-110 hover:-rotate-2"
          >
            {hud?.over ? 'Encore' : 'Jouer'}
          </button>
        </div>
      )}
    </div>
  );
}
