import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/500-italic.css';
import '@fontsource/barlow-condensed/700-italic.css';
import './persona3.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import ShaderCanvas from '@/shared/ui/ShaderCanvas.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import { moonPath, moonPhase } from './moon.js';
import { WATER } from './water.js';

const MENU = [
  {
    title: 'Le lycée',
    scene: 1,
    text: 'De jour, un lycée tout à fait normal. On révise, on traîne au centre commercial, on se fait des amis avant que tout bascule.',
  },
  {
    title: 'S.E.E.S.',
    scene: 2,
    text: 'De nuit, un petit groupe reste éveillé pendant l’heure que personne d’autre ne voit. Pour appeler leur Persona, ils pointent un évocateur sur leur propre tempe.',
  },
  {
    title: 'Équipe',
    scene: 3,
    text: 'Chacun a son tempérament, ses faiblesses et ses soirées. Reload leur donne enfin tout le temps qu’ils méritent.',
  },
  {
    title: 'Assaut',
    scene: 4,
    text: 'Touche la faiblesse de tous les ennemis, et le menu entier s’efface pour une attaque générale.',
  },
  {
    title: 'Persona',
    scene: 5,
    text: 'L’écran se brise comme du verre. C’est la signature de la série : même l’interface est en colère.',
  },
];

const pad = (n) => String(n).padStart(2, '0');

// Une horloge à l'heure réelle. Maintenir le bouton la précipite vers minuit.
function useMidnight() {
  const [clock, setClock] = useState(() => new Date());
  const [rushing, setRushing] = useState(false);
  const [dark, setDark] = useState(false);
  const offset = useRef(0);

  useEffect(() => {
    if (dark) return undefined;
    let frame = 0;
    let last = performance.now();
    let speed = 1;
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const time = new Date(Date.now() + offset.current);
      const midnight = new Date(time).setHours(24, 0, 0, 0);
      const left = midnight - time;
      if (rushing) {
        // On accélère, puis on ralentit juste avant minuit pour le suspense.
        speed = Math.min(speed * (1 + dt * 5), 32000, Math.max(9, (left / 1000) * 2.6));
        offset.current += Math.min(left, dt * 1000 * speed);
        if (left < 400) {
          setDark(true);
          setRushing(false);
          return;
        }
      }
      setClock(new Date(Date.now() + offset.current));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [rushing, dark]);

  const wake = () => {
    offset.current = 0;
    setDark(false);
  };
  return { clock, dark, rushing, setRushing, wake };
}

function Moon({ now }) {
  const moon = useMemo(() => moonPhase(now), [now]);
  const days = Math.round(moon.daysToFull);
  return (
    <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
      <svg
        viewBox="-110 -110 220 220"
        className="w-[min(70vw,24rem)]"
        role="img"
        aria-label={moon.name}
      >
        <circle r="100" fill="#fff" opacity=".07" />
        <path d={moonPath(moon.phase, 100)} fill="#ffe78a" />
        <g fill="#000" opacity=".1">
          <circle cx="-30" cy="-34" r="20" />
          <circle cx="24" cy="10" r="30" />
          <circle cx="-26" cy="44" r="14" />
          <circle cx="46" cy="-46" r="10" />
        </g>
      </svg>
      <div>
        <h2>{moon.name}</h2>
        <p className="mt-6 max-w-lg text-2xl leading-snug">
          C’est la vraie lune de ce soir, éclairée à {Math.round(moon.light * 100)} %. Dans le jeu,
          une grande Ombre attaque à chaque pleine lune.
        </p>
        <p className="mt-4 text-3xl font-bold text-(--accent) italic">
          {days === 0
            ? 'C’est ce soir. Prépare-toi.'
            : `Prochaine attaque dans ${days} jour${days > 1 ? 's' : ''}.`}
        </p>
      </div>
    </div>
  );
}

// Le menu : des mots énormes, posés de travers sur les captures du jeu.
function PauseMenu() {
  const [active, setActive] = useState(0);
  const item = MENU[active];
  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + MENU.length) % MENU.length;
    setActive(next);
    event.currentTarget.children[next].focus();
  };
  return (
    <section className="p3-pause relative min-h-screen overflow-hidden" aria-label="Le menu pause">
      {MENU.map(({ scene }, i) => (
        <img
          key={scene}
          src={sceneOf('p3r', scene)}
          alt=""
          loading="lazy"
          className={`p3-shot p3-back ${i === active ? 'is-on' : ''}`}
        />
      ))}
      <div className="relative flex min-h-screen max-w-4xl flex-col justify-end gap-8 px-5 py-20 sm:px-12">
        <div
          className="p3-menu isolate"
          role="tablist"
          aria-label="Menu"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
        >
          {MENU.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              role="tab"
              id={`p3-tab-${i}`}
              aria-selected={i === active}
              aria-controls="p3-panel"
              tabIndex={i === active ? 0 : -1}
              style={{ '--i': i }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              {title}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="p3-panel"
          aria-labelledby={`p3-tab-${active}`}
          className="p3-shard max-w-2xl bg-[#0019a8] px-14 py-6"
        >
          <p key={item.scene} className="text-2xl leading-snug">
            {item.text}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Persona3Page() {
  const { clock, dark, rushing, setRushing, wake } = useMidnight();
  const [today] = useState(() => new Date());
  const values = useMemo(() => ({ uDark: dark ? 1 : 0 }), [dark]);
  const time = dark ? '00:00' : `${pad(clock.getHours())}:${pad(clock.getMinutes())}`;
  const hold = {
    onPointerDown: () => setRushing(true),
    onPointerUp: () => setRushing(false),
    onPointerLeave: () => setRushing(false),
    onPointerCancel: () => setRushing(false),
    onKeyDown: (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setRushing(true);
      }
    },
    onKeyUp: () => setRushing(false),
    onBlur: () => setRushing(false),
    onContextMenu: (e) => e.preventDefault(),
  };

  return (
    <div className="p3" data-dark={dark}>
      <header className="relative h-screen min-h-[40rem] overflow-hidden">
        <ShaderCanvas fragment={WATER} values={values} className="absolute inset-0 h-full w-full" />
        <div className="p3-hero-art absolute inset-y-0 right-0 w-full sm:w-[78%]">
          <img
            src={MEDIA.p3r.hero}
            alt="Le protagoniste, son évocateur à la main"
            className="h-full w-full object-cover object-[12%_50%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-(--p3-deep) via-transparent" />
        <div className="absolute inset-x-5 bottom-[7vh] sm:inset-x-12">
          <h1>
            <GameLogo id="p3r" alt="Persona 3 Reload" className="w-40 sm:w-64" />
          </h1>
          <p className="p3-clock mt-4" aria-label={`Il est ${time}`}>
            {time}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            {dark ? (
              <>
                <p className="max-w-md text-2xl leading-snug">
                  L’Heure Sombre. Une heure de plus, entre deux jours, que presque personne ne vit.
                </p>
                <button
                  type="button"
                  onClick={wake}
                  className="-skew-x-12 cursor-pointer bg-(--accent) px-7 py-3 text-2xl font-bold text-black italic"
                >
                  Revenir au jour
                </button>
              </>
            ) : (
              <button
                type="button"
                {...hold}
                className={`-skew-x-12 cursor-pointer touch-none px-7 py-3 text-2xl font-bold italic transition-colors select-none ${rushing ? 'bg-[#e8112d] text-white' : 'bg-white text-[#0019a8]'}`}
              >
                {rushing ? 'Tiens bon…' : 'Maintiens jusqu’à minuit'}
              </button>
            )}
          </div>
        </div>
      </header>
      <PauseMenu />
      <section className="mx-auto max-w-6xl px-5 py-28 sm:px-12" aria-label="La lune ce soir">
        <Moon now={today} />
      </section>

      <GameFooter id="p3r" credit="ATLUS, SEGA" />
    </div>
  );
}
