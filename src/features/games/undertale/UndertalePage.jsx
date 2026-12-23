import '@fontsource/vt323/400.css';
import './undertale.css';
import Reveal from '@/shared/ui/Reveal.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import Dialogue from './Dialogue.jsx';
import Fight from './Fight.jsx';

const SCENES = [
  { scene: 1, text: 'Au début, une légende racontée en quatre couleurs.' },
  { scene: 2, text: 'Puis une chute, et un lit de fleurs jaunes.' },
  { scene: 3, text: 'Marcher dans des feuilles mortes te remplit de courage. Vraiment.' },
  { scene: 4, text: 'Même la bibliothèque a une faute dans son nom.' },
];

export default function UndertalePage() {
  return (
    <div className="ut">
      <header className="relative flex h-screen min-h-[34rem] flex-col items-center justify-center gap-12 overflow-hidden px-5">
        <img
          src={MEDIA.undertale.hero}
          alt=""
          className="ut-pixel absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <h1 className="relative bg-black p-6 sm:p-10">
          <GameLogo id="undertale" alt="Undertale" className="w-[min(80vw,46rem)]" />
        </h1>
        <Dialogue
          className="ut-box relative w-full max-w-3xl"
          text="Un jeu de rôle où personne n’est obligé de mourir. Le savoir ne te rend pas plus tranquille."
        />
      </header>
      <section className="px-5 py-28" aria-labelledby="ut-fight">
        <div className="mx-auto mb-14 max-w-3xl">
          <h2 id="ut-fight">À toi de choisir</h2>
          <p className="mt-6 text-3xl leading-tight">
            Un adversaire maison, sorti d’un vieux grenier. Tu peux le casser. Tu peux aussi lui
            demander ce qui ne va pas.
          </p>
        </div>
        <Fight />
      </section>
      <section className="mx-auto max-w-5xl space-y-24 px-5 pb-28" aria-label="Le jeu">
        {SCENES.map(({ scene, text }, i) => (
          <Reveal key={scene}>
            <figure className={`flex flex-col gap-6 md:w-[78%] ${i % 2 ? 'md:ml-auto' : ''}`}>
              <img
                src={sceneOf('undertale', scene)}
                alt=""
                loading="lazy"
                className="ut-pixel w-full border-[6px] border-white"
              />
              <figcaption className="text-3xl leading-tight">* {text}</figcaption>
            </figure>
          </Reveal>
        ))}
      </section>
      <GameFooter id="undertale" credit="tobyfox" />
    </div>
  );
}
