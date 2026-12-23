import { useCallback, useEffect, useRef, useState } from 'react';
import Dialogue from './Dialogue.jsx';
import {
  ACTS,
  BOX,
  FOE_HP,
  HIT,
  MAX_HP,
  canSpare,
  newDodge,
  newFight,
  play,
  stepDodge,
} from './fight.js';
import { fan, heart } from './sprites.js';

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
const UNIT = 60;

// Il se souvient de la partie d'avant, tant que l'onglet reste ouvert.
const memory = {
  read() {
    try {
      return sessionStorage.getItem('ventirax');
    } catch {
      return null;
    }
  },
  write(end) {
    try {
      sessionStorage.setItem('ventirax', end);
    } catch {
      // Stockage refusé : il oubliera, tant pis.
    }
  },
};
const OPENING = {
  casse: 'Ventirax est de retour. Il te regarde comme s’il savait ce que tu as fait.',
  epargne: 'Ventirax te reconnaît. Il fait semblant d’être en colère, pour la forme.',
};
const opening = () =>
  OPENING[memory.read()] ?? 'Ventirax, le ventilateur du grenier, te bloque la route en grinçant.';

function Foe({ fight, hurt }) {
  const canvas = useRef(null);
  const state = useRef(null);
  useEffect(() => {
    state.current = { acts: fight.acts, end: fight.end, hurt };
  }, [fight, hurt]);
  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    let frame = 0;
    let last = performance.now();
    let angle = 0;
    const loop = (now) => {
      const { acts, end } = state.current;
      const speed = end === 'casse' ? 0 : 9 - acts.length * 2;
      angle += speed * Math.min(0.05, (now - last) / 1000);
      last = now;
      fan(ctx, { angle, ...state.current });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <canvas
      ref={canvas}
      width="64"
      height="72"
      role="img"
      aria-label="Ventirax, un vieux ventilateur avec un visage"
      className={`ut-pixel mx-auto h-[min(38vh,20rem)] ${hurt ? 'ut-shake' : ''}`}
    />
  );
}

function Dodge({ fight, onEnd }) {
  const canvas = useRef(null);
  useEffect(() => {
    const field = canvas.current;
    const ctx = field.getContext('2d');
    const dodge = newDodge(fight, Math.floor(Math.random() * 1e9));
    const keys = new Set();
    let drag = null;
    let frame = 0;
    let last = performance.now();
    field.focus({ preventScroll: true });
    const onKey = (event) => {
      if (!KEYS[event.code]) return;
      event.preventDefault();
      keys[event.type === 'keydown' ? 'add' : 'delete'](event.code);
    };
    // Au doigt, le cœur suit le mouvement, sans être caché dessous.
    const onPointer = (event) => {
      if (event.type === 'pointerdown') {
        field.setPointerCapture(event.pointerId);
        drag = [event.clientX, event.clientY];
      } else if (event.type !== 'pointermove') drag = null;
      else if (drag) {
        const scale = BOX.w / field.clientWidth;
        dodge.x += (event.clientX - drag[0]) * scale * 1.25;
        dodge.y += (event.clientY - drag[1]) * scale * 1.25;
        drag = [event.clientX, event.clientY];
      }
    };
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const input = { x: 0, y: 0 };
      for (const code of keys) {
        input.x += KEYS[code][0];
        input.y += KEYS[code][1];
      }
      const over = stepDodge(dodge, input, dt);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, field.width, field.height);
      ctx.fillStyle = '#fff';
      for (const p of dodge.dust) {
        const s = Math.round(p.r * UNIT);
        ctx.fillRect(Math.round(p.x * UNIT) - s, Math.round(p.y * UNIT) - s / 2, s * 2, s);
        ctx.fillRect(Math.round(p.x * UNIT) - s / 2, Math.round(p.y * UNIT) - s, s, s * 2);
      }
      if (!dodge.safe || Math.floor(now / 90) % 2) heart(ctx, dodge.x * UNIT, dodge.y * UNIT, 5);
      if (over || dodge.hits * HIT >= fight.hp) onEnd(dodge.hits);
      else frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);
    const events = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'];
    for (const name of events) field.addEventListener(name, onPointer);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKey);
      for (const name of events) field.removeEventListener(name, onPointer);
    };
  }, [fight, onEnd]);
  return (
    <canvas
      ref={canvas}
      width={BOX.w * UNIT}
      height={BOX.h * UNIT}
      tabIndex={-1}
      role="application"
      aria-label="Esquive la poussière avec les flèches"
      className="mx-auto block w-full max-w-xl touch-none border-[6px] border-white outline-none"
    />
  );
}

// Une barre qui file : on frappe au milieu.
function Aim({ onStrike }) {
  const bar = useRef(null);
  const start = useRef(0);
  useEffect(() => {
    start.current = performance.now();
  }, []);
  const strike = () => {
    const t = ((performance.now() - start.current) / 1300) % 2;
    const at = t > 1 ? 2 - t : t;
    onStrike(1 - Math.abs(at - 0.5) * 2);
  };
  return (
    <button
      type="button"
      autoFocus
      onClick={strike}
      aria-label="Frapper"
      className="ut-aim relative block h-40 w-full cursor-pointer border-[6px] border-white"
    >
      <span ref={bar} className="ut-bar" />
    </button>
  );
}

export default function Fight() {
  const [fight, setFight] = useState(newFight);
  const [line, setLine] = useState(opening);
  const [phase, setPhase] = useState('menu'); // menu, agir, viser, lire, esquive, fin
  const [hurt, setHurt] = useState(false);
  const spare = canSpare(fight);

  const act = (action, power) => {
    const [next, text] = play(fight, action, power);
    setLine(text);
    setFight(next);
    if (next === fight) return setPhase('menu');
    if (action === 'attaquer') {
      setHurt(true);
      setTimeout(() => setHurt(false), 500);
    }
    if (next.end) {
      memory.write(next.end);
      return setPhase('fin');
    }
    return setPhase('lire');
  };

  const afterDodge = useCallback((hits) => {
    setFight((f) => {
      const hp = Math.max(0, f.hp - hits * HIT);
      return { ...f, hp, end: hp ? null : 'perdu' };
    });
    setPhase('menu');
    setLine(
      hits
        ? 'Tu as de la poussière plein les yeux. Mais tu es toujours là.'
        : 'Rien ne t’a touché. Ventirax a l’air impressionné.',
    );
  }, []);

  const lost = fight.end === 'perdu';
  const over = lost || phase === 'fin';
  const again = () => {
    setFight(newFight());
    setLine(opening());
    setPhase('menu');
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Foe fight={fight} hurt={hurt} />
      <div className="mt-6 min-h-[12.5rem]">
        {phase === 'esquive' && <Dodge fight={fight} onEnd={afterDodge} />}
        {phase === 'viser' && <Aim onStrike={(power) => act('attaquer', power)} />}
        {phase === 'agir' && (
          <ul className="ut-box grid min-h-[12.5rem] content-center gap-3 sm:grid-cols-2">
            {ACTS.map(({ id, label }, i) => (
              <li key={id}>
                <button
                  type="button"
                  autoFocus={i === 0}
                  onClick={() => act(id)}
                  className="ut-choice"
                >
                  * {label}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => setPhase('menu')} className="ut-choice">
                * Revenir
              </button>
            </li>
          </ul>
        )}
        {(phase === 'menu' || phase === 'lire' || phase === 'fin') && (
          <div className="ut-box flex min-h-[12.5rem] flex-col justify-between gap-4">
            <Dialogue
              text={lost ? 'Tu tombes. Mais tu n’es pas du genre à en rester là, pas vrai ?' : line}
            />
            {phase === 'lire' && (
              <button
                type="button"
                autoFocus
                onClick={() => setPhase('esquive')}
                className="ut-choice self-end"
              >
                Continuer ▼
              </button>
            )}
            {over && (
              <button type="button" onClick={again} className="ut-choice self-end">
                Recommencer ▼
              </button>
            )}
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2 text-3xl">
        <p>TOI</p>
        <p className="flex items-center gap-3">
          PV
          <span className="block h-6 w-28 bg-[#c00]">
            <span
              className="block h-full bg-[#ff0]"
              style={{ width: `${(fight.hp / MAX_HP) * 100}%` }}
            />
          </span>
          {fight.hp} / {MAX_HP}
        </p>
        <p className={spare ? 'text-[#ff0]' : ''}>
          VENTIRAX {Math.ceil((fight.foe / FOE_HP) * 100)} %
        </p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Attaquer', () => setPhase('viser')],
          ['Agir', () => setPhase('agir')],
          [`Café × ${fight.coffee}`, () => act('cafe')],
          ['Épargner', () => act('epargner')],
        ].map(([label, onClick], i) => (
          <button
            key={i}
            type="button"
            onClick={onClick}
            disabled={phase !== 'menu' || over}
            className={`ut-button ${i === 3 && spare ? 'is-ready' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
