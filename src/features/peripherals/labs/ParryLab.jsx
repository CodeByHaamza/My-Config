import { useCallback, useEffect, useRef, useState } from 'react';
import { useGamepad } from '../useGamepad.js';
import { judge } from './parry.js';

const WINDUP = 1.15; // secondes avant le premier impact
const TEXT = {
  attente: 'Prêt ?',
  parfait: 'Parade parfaite',
  bloque: 'Bloqué',
  rate: 'Touché',
  fini: 'Garde brisée',
};

export default function ParryLab() {
  const { pad } = useGamepad();
  const [running, setRunning] = useState(false);
  const [state, setState] = useState('attente');
  const [score, setScore] = useState({ streak: 0, best: 0 });
  const [posture, setPosture] = useState(0);
  const ring = useRef(null);
  const sparks = useRef(null);
  const game = useRef({ impact: 0, done: false, pressed: false });

  const next = useCallback((streak) => {
    const speed = Math.max(0.42, WINDUP - streak * 0.055);
    const feint = streak > 3 && Math.random() < 0.35 ? 0.35 : 0;
    game.current = {
      ...game.current,
      start: performance.now() / 1000 + 0.35,
      length: speed + feint,
      done: false,
    };
  }, []);

  const resolve = useCallback((result) => {
    game.current.done = true;
    setState(result);
    if (result === 'parfait') {
      sparks.current?.animate(
        [
          { opacity: 1, transform: 'scale(0.3) rotate(0deg)' },
          { opacity: 0, transform: 'scale(1.7) rotate(25deg)' },
        ],
        { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
    }
    setScore(({ streak, best }) => {
      const now = result === 'rate' ? 0 : streak + 1;
      return { streak: now, best: Math.max(best, now) };
    });
    setPosture((p) =>
      Math.min(100, Math.max(0, p + { parfait: -12, bloque: 14, rate: 38 }[result])),
    );
  }, []);

  const strike = useCallback(() => {
    const g = game.current;
    if (!running) {
      setRunning(true);
      setPosture(0);
      setScore((s) => ({ ...s, streak: 0 }));
      setState('attente');
      next(0);
      return;
    }
    if (g.done) return;
    const offset = performance.now() / 1000 - (g.start + g.length);
    if (offset < -0.55) return; // trop tôt pour compter
    resolve(judge(offset));
  }, [running, next, resolve]);

  // Coup suivant, ou fin de partie quand la garde est brisée.
  useEffect(() => {
    if (!running || !['parfait', 'bloque', 'rate'].includes(state)) return undefined;
    const timer = setTimeout(() => {
      if (posture >= 100) {
        setRunning(false);
        setState('fini');
      } else {
        next(score.streak);
        setState('attente');
      }
    }, 520);
    return () => clearTimeout(timer);
  }, [running, state, posture, score.streak, next]);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const g = game.current;
      const now = performance.now() / 1000;
      const button = pad.current?.buttons[0]?.pressed;
      if (button && !g.pressed) strike();
      g.pressed = button;
      if (running && !g.done) {
        const u = (now - g.start) / g.length;
        if (ring.current) {
          ring.current.style.opacity = u < 0 ? 0 : 1;
          ring.current.style.transform = `scale(${1 + 2.6 * Math.max(0, 1 - u) ** 1.4})`;
        }
        if (now - g.start - g.length > 0.17) resolve('rate');
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [pad, running, strike, resolve]);

  return (
    <div className="bg-panel p-6 sm:p-10">
      <button
        type="button"
        onPointerDown={strike}
        onKeyDown={(event) => {
          if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
            event.preventDefault();
            strike();
          }
        }}
        aria-label={running ? 'Parer' : 'Commencer'}
        className="relative flex h-80 w-full cursor-pointer touch-manipulation items-center justify-center overflow-hidden bg-[radial-gradient(circle,#2a1409,#090707_70%)] select-none"
      >
        <span className="absolute h-24 w-24 rounded-full border-4 border-[#ffb35c]" />
        <span
          ref={ring}
          className="absolute h-24 w-24 rounded-full border-4 border-white opacity-0"
        />
        <span
          ref={sparks}
          aria-hidden="true"
          className="absolute h-72 w-72 opacity-0 [background:repeating-conic-gradient(#ffcf7a_0_2deg,transparent_2deg_15deg)] [mask:radial-gradient(circle,transparent_22%,#000_24%,transparent_70%)]"
        />
        <span
          className={`font-display relative text-2xl uppercase sm:text-3xl ${{ parfait: 'text-[#ffcf7a]', rate: 'text-[#ff4b4b]', fini: 'text-[#ff4b4b]' }[state] ?? 'text-white'}`}
          aria-live="polite"
        >
          {!running && state === 'attente' ? 'Clique pour dégainer' : TEXT[state]}
        </span>
        <span className="absolute inset-x-[15%] bottom-6 h-2 bg-white/10">
          <span
            className="mx-auto block h-full bg-[#ff9a3d] transition-[width] duration-300"
            style={{ width: `${posture}%` }}
          />
        </span>
      </button>
      <div className="mt-5 flex justify-between text-muted">
        <p>
          Série <strong className="font-tech text-xl text-white">{score.streak}</strong>
        </p>
        <p>
          Record <strong className="font-tech text-xl text-white">{score.best}</strong>
        </p>
      </div>
    </div>
  );
}
