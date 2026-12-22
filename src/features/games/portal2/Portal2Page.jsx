import '@fontsource/overpass/400.css';
import '@fontsource/overpass/700.css';
import './portal2.css';
import Reveal from '@/shared/ui/Reveal.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import Chamber from './Chamber.jsx';

const SCENES = [
  { scene: 1, text: 'Au début, une pièce blanche, une porte, un bouton. Rien de méchant.' },
  { scene: 4, text: 'Trois heures plus tard, tu fais rebondir du gel bleu dans un laser.' },
];

// Le mur du laboratoire s'ouvre panneau par panneau sur l'image du jeu.
function Panels() {
  return (
    <div className="p2-panels" aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => (
        <span key={i} style={{ '--x': i % 10, '--y': Math.floor(i / 10) }} />
      ))}
    </div>
  );
}

export default function Portal2Page() {
  return (
    <div className="p2">
      <header className="relative h-screen min-h-[34rem] overflow-hidden bg-[#22292f]">
        <img
          src={MEDIA.portal2.hero}
          alt="Les ruines du laboratoire"
          className="absolute inset-0 h-full w-full object-cover object-left"
        />
        <Panels />
        <div className="absolute inset-x-5 bottom-[10vh] sm:inset-x-14">
          <h1>
            <GameLogo id="portal2" alt="Portal 2" className="w-[min(82vw,40rem)]" />
          </h1>
          <p className="mt-6 max-w-xl text-2xl leading-snug font-bold text-white">
            Deux trous, une pièce, et ton cerveau qui met dix minutes à accepter que ça marche.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-28 sm:px-8" aria-labelledby="p2-game">
        <h2 id="p2-game">À toi de tricher avec l’espace</h2>
        <p className="mt-4 mb-12 max-w-2xl text-xl leading-relaxed text-[#4a555e]">
          Trois salles inventées pour ce site, avec une vraie physique : la bille garde son élan en
          traversant. Amène-la sur le bouton rouge.
        </p>
        <Chamber />
      </section>
      <section className="mx-auto grid max-w-6xl gap-16 px-5 pb-28 sm:px-8" aria-label="Le jeu">
        {SCENES.map(({ scene, text }, i) => (
          <Reveal key={scene}>
            <figure
              className={`grid items-center gap-8 md:grid-cols-[2fr_1fr] ${i % 2 ? 'md:[&>img]:order-2' : ''}`}
            >
              <img src={sceneOf('portal2', scene)} alt="" loading="lazy" className="w-full" />
              <figcaption className="text-2xl leading-snug font-bold">{text}</figcaption>
            </figure>
          </Reveal>
        ))}
      </section>
      <GameFooter id="portal2" credit="Valve" />
    </div>
  );
}
