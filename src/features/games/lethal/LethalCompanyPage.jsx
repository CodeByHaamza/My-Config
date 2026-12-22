import '@fontsource/vt323/400.css';
import './lethal.css';
import Reveal from '@/shared/ui/Reveal.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import Terminal from './Terminal.jsx';
import TorchHunt from './TorchHunt.jsx';

const SCENES = [
  { scene: 4, text: 'À quatre, on se perd de vue en trente secondes.' },
  { scene: 2, text: 'Quelqu’un crie dans la radio. Puis plus rien.' },
];

export default function LethalCompanyPage() {
  return (
    <div className="lc">
      <header className="relative h-screen min-h-[34rem] overflow-hidden bg-black">
        <img
          src={MEDIA.lethal.hero}
          alt="Quatre silhouettes en scaphandre"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="lc-lines absolute inset-0" />
        <div className="absolute inset-x-5 bottom-[9vh] flex flex-col items-start gap-6 sm:inset-x-14">
          <h1 className="bg-[#ff2a12] p-6 sm:p-8">
            <GameLogo id="lethal" alt="Lethal Company" className="w-[min(70vw,26rem)]" />
          </h1>
          <p className="max-w-2xl text-3xl leading-tight text-white sm:text-4xl">
            Un boulot simple : ramasser de la ferraille, la vendre, survivre. Dans cet ordre.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8" aria-labelledby="lc-hunt">
        <h2 id="lc-hunt">Couloir 5</h2>
        <p className="mt-5 mb-10 max-w-2xl text-3xl leading-tight">
          Ta lampe éclaire peu. Ce qui est dans le noir n’avance que lorsque tu ne l’éclaires pas.
        </p>
        <TorchHunt />
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8" aria-labelledby="lc-term">
        <h2 id="lc-term">Terminal de bord</h2>
        <div className="mt-8">
          <Terminal />
        </div>
      </section>
      <section className="grid md:grid-cols-2" aria-label="Le jeu">
        {SCENES.map(({ scene, text }) => (
          <figure key={scene} className="relative aspect-[4/3] overflow-hidden">
            <img
              src={sceneOf('lethal', scene)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent px-6 pt-24 pb-8 text-3xl leading-tight text-white">
              <Reveal>{text}</Reveal>
            </figcaption>
          </figure>
        ))}
      </section>
      <GameFooter id="lethal" credit="Zeekerss" />
    </div>
  );
}
