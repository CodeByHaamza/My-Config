import '@fontsource/lilita-one/400.css';
import './megabonk.css';
import Reveal from '@/shared/ui/Reveal.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import BugHunt from './BugHunt.jsx';

const SCENES = [
  { scene: 3, text: 'Un squelette en skate. Pourquoi pas.' },
  { scene: 2, text: 'Un singe à lunettes. Évidemment.' },
  { scene: 4, text: 'Et au bout de dix minutes, plus rien n’est lisible. C’est le but.' },
];

export default function MegabonkPage() {
  return (
    <div className="mb">
      <header className="relative h-screen min-h-[34rem] overflow-hidden">
        <img
          src={MEDIA.megabonk.hero}
          alt="Un chevalier en armure frappe un monstre"
          className="absolute inset-0 h-full w-full object-cover object-[22%_50%]"
        />
        <div className="absolute inset-x-5 bottom-[9vh] sm:inset-x-14">
          <h1 className="mb-logo">
            <GameLogo id="megabonk" alt="Megabonk" className="w-[min(86vw,46rem)]" />
          </h1>
          <p className="mb-text mt-5 max-w-xl text-2xl leading-snug text-white sm:text-3xl">
            Le jeu qu’on lance pour cinq minutes. Il est maintenant deux heures du matin.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-10" aria-labelledby="mb-game">
        <h2 id="mb-game">Chasse aux bugs</h2>
        <p className="mt-4 mb-8 max-w-2xl font-sans text-xl leading-relaxed font-semibold">
          Même genre de folie, mais fait maison : tu es un ventirad, et les bugs arrivent de
          partout. Il frappe tout seul, toi tu esquives. Flèches ou ZQSD, ou glisse le doigt.
        </p>
        <BugHunt />
      </section>
      <section
        className="mx-auto grid max-w-7xl gap-8 px-5 pb-28 sm:px-10 md:grid-cols-3"
        aria-label="Le jeu"
      >
        {SCENES.map(({ scene, text }, i) => (
          <Reveal key={scene} delay={i * 90}>
            <figure className={i === 1 ? 'md:mt-14' : ''}>
              <img
                src={sceneOf('megabonk', scene)}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl border-8 border-black object-cover"
              />
              <figcaption className="mt-4 text-2xl leading-tight">{text}</figcaption>
            </figure>
          </Reveal>
        ))}
      </section>
      <GameFooter id="megabonk" credit="vedinad" />
    </div>
  );
}
