import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { inSentence } from '@/shared/lib/format.js';
import SoftPage from '../SoftPage.jsx';
import { GAMES } from '@/shared/siteMap.js';

const LOOPS = 6;
const REEL = Array.from({ length: LOOPS }, () => GAMES).flat();

export default function SteamPage() {
  const [index, setIndex] = useState(Math.floor(GAMES.length / 2));
  const [spinning, setSpinning] = useState(false);
  const [step, setStep] = useState(236);
  const reel = useRef(null);
  const timer = useRef(0);
  const game = GAMES[index % GAMES.length];

  useEffect(() => {
    const measure = () =>
      setStep(reel.current.children[1].offsetLeft - reel.current.children[0].offsetLeft);
    measure();
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(timer.current);
    };
  }, []);

  const spin = () => {
    // On rembobine sans animation, puis on file vers un jeu tiré au hasard.
    setSpinning(false);
    setIndex((i) => i % GAMES.length);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setSpinning(true);
        setIndex((LOOPS - 2) * GAMES.length + Math.floor(Math.random() * GAMES.length));
        timer.current = setTimeout(() => setSpinning(false), 3300);
      }),
    );
  };

  return (
    <SoftPage
      id="steam"
      title="On joue à quoi ce soir ?"
      intro="Le vrai problème d’une bibliothèque pleine, c’est de choisir. Alors on laisse faire le hasard."
    >
      <div className="relative -mx-5 overflow-hidden py-6 sm:-mx-10">
        <ul
          ref={reel}
          className="relative left-1/2 flex w-max gap-4"
          style={{
            transform: `translateX(${-index * step - (step - 16) / 2}px)`,
            transition: spinning ? 'transform 3.2s cubic-bezier(0.12, 0.7, 0.1, 1)' : 'none',
          }}
        >
          {REEL.map((item, i) => (
            <li
              key={`${item.id}-${i}`}
              className={`w-36 shrink-0 transition duration-500 sm:w-56 ${i === index && !spinning ? 'scale-110' : 'scale-90 opacity-45'}`}
            >
              <img
                src={item.cover}
                alt=""
                className="aspect-[2/3] w-full rounded-lg object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="cursor-pointer bg-accent px-8 py-3.5 text-lg font-bold text-ink disabled:opacity-50"
        >
          {spinning ? 'Ça tourne…' : 'Tirer au sort'}
        </button>
        {!spinning && (
          <Link
            to={game.path}
            className="text-lg text-white underline underline-offset-8"
            aria-live="polite"
          >
            {game.title} : {inSentence(game.pitch)}
          </Link>
        )}
      </div>
    </SoftPage>
  );
}
