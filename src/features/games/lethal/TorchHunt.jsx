import { useEffect, useRef, useState } from 'react';
import { sceneOf } from '@/shared/gameMedia.js';
import { BEAM, FIELD, grab, loot, newHunt, quotaFor, stepHunt } from './hunt.js';

const pct = (value, max) => `${(value / max) * 100}%`;

export default function TorchHunt() {
  const [phase, setPhase] = useState('pret'); // pret, chasse, paye, vire, attrape
  const [bag, setBag] = useState(0);
  const [day, setDay] = useState(1);
  const [message, setMessage] = useState('');
  const [first] = useState(() => newHunt(7));
  const hunt = useRef(first);
  const field = useRef(null);
  const dark = useRef(null);
  const thing = useRef(null);
  const [items, setItems] = useState(first.items);
  const quota = quotaFor(day);

  const begin = (nextDay) => {
    hunt.current = newHunt(nextDay * 7919 + Math.floor(Math.random() * 1e6), nextDay);
    setItems([...hunt.current.items]);
    setDay(nextDay);
    setBag(0);
    setMessage('Clique sur ce qui brille. Et ne lui tourne pas le dos trop longtemps.');
    setPhase('chasse');
    field.current.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (phase !== 'chasse') return undefined;
    let frame = 0;
    let last = performance.now();
    const loop = (now) => {
      const h = stepHunt(hunt.current, Math.min(0.05, (now - last) / 1000));
      last = now;
      dark.current.style.setProperty('--x', pct(h.lamp.x, FIELD.w));
      dark.current.style.setProperty('--y', pct(h.lamp.y, FIELD.h));
      dark.current.style.setProperty('--b', pct(BEAM, FIELD.w));
      const distance = Math.hypot(h.lamp.x - h.thing.x, h.lamp.y - h.thing.y);
      thing.current.style.left = pct(h.thing.x, FIELD.w);
      thing.current.style.top = pct(h.thing.y, FIELD.h);
      thing.current.style.opacity = h.thing.lit ? 1 : Math.max(0, 1 - distance / 5) * 0.8;
      if (h.caught) {
        setPhase('attrape');
        return;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const aim = (event) => {
    const rect = field.current.getBoundingClientRect();
    hunt.current.lamp = {
      x: ((event.clientX - rect.left) / rect.width) * FIELD.w,
      y: ((event.clientY - rect.top) / rect.height) * FIELD.h,
    };
  };
  const take = () => {
    const item = grab(hunt.current);
    if (!item) return;
    setItems([...hunt.current.items]);
    setBag(loot(hunt.current));
    setMessage(`${item.name} : ${item.value.toLocaleString('fr-FR')} €`);
  };
  const onKeyDown = (event) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
      event.key
    ];
    if (phase !== 'chasse' || event.target !== event.currentTarget) return;
    if (step) {
      event.preventDefault();
      const { lamp } = hunt.current;
      lamp.x = Math.min(FIELD.w, Math.max(0, lamp.x + step[0] * 0.45));
      lamp.y = Math.min(FIELD.h, Math.max(0, lamp.y + step[1] * 0.45));
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      take();
    }
  };

  const texts = {
    pret: ['Descendre', 'Des pièces de mon PC traînent dans le noir. Il y a aussi autre chose.'],
    paye: [
      'Jour suivant',
      `Quota atteint : ${bag.toLocaleString('fr-FR')} €. On t’en demandera plus demain.`,
    ],
    vire: [
      'Réessayer',
      `Il manque ${(quota - bag).toLocaleString('fr-FR')} €. Ton contrat est terminé.`,
    ],
    attrape: ['Réessayer', 'Elle a bougé pendant que tu regardais ailleurs. Butin perdu.'],
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 text-2xl">
        <p>Jour {day}</p>
        <p aria-live="polite">
          Sac {bag.toLocaleString('fr-FR')} € / quota {quota.toLocaleString('fr-FR')} €
        </p>
      </div>
      <div
        ref={field}
        tabIndex={0}
        role="application"
        aria-label="Couloir sombre. Flèches pour déplacer la lampe, Entrée pour ramasser."
        onKeyDown={onKeyDown}
        onPointerMove={aim}
        onPointerDown={(event) => {
          if (phase !== 'chasse') return;
          aim(event);
          take();
        }}
        className={`relative aspect-video w-full touch-none overflow-hidden bg-black select-none ${phase === 'chasse' ? 'cursor-none' : ''}`}
      >
        <img
          src={sceneOf('lethal', 5)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover brightness-[2.2]"
        />
        {items
          .filter((item) => !item.taken)
          .map((item) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              className="absolute w-[13%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: pct(item.x, FIELD.w), top: pct(item.y, FIELD.h) }}
            />
          ))}
        <div ref={dark} className="lc-dark absolute inset-0" />
        <span ref={thing} className="lc-eyes" aria-hidden="true" />
        {phase !== 'chasse' && (
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center ${phase === 'attrape' ? 'bg-[#a80d00]/90' : 'bg-black/80'}`}
          >
            <p className="max-w-xl text-3xl leading-tight">{texts[phase][1]}</p>
            <button
              type="button"
              onClick={() => begin(phase === 'paye' ? day + 1 : 1)}
              className="cursor-pointer border-2 border-current px-8 py-2 text-3xl hover:bg-white hover:text-black"
            >
              {texts[phase][0]}
            </button>
          </div>
        )}
      </div>
      <div className="mt-4 flex min-h-14 flex-wrap items-center justify-between gap-4 text-2xl">
        <p aria-live="polite">{phase === 'chasse' && message}</p>
        {phase === 'chasse' && (
          <button
            type="button"
            onClick={() => setPhase(bag >= quota ? 'paye' : 'vire')}
            className="cursor-pointer border-2 border-current px-6 py-1 hover:bg-[#ff4a1c] hover:text-black"
          >
            Remonter et vendre
          </button>
        )}
      </div>
    </div>
  );
}
