import '@fontsource/anton/400.css';
import '@fontsource/special-elite/400.css';
import '@fontsource/barlow-condensed/700.css';
import './persona5.css';
import Reveal from '@/shared/ui/Reveal.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import AllOutAttack from './AllOutAttack.jsx';
import CallingCard from './CallingCard.jsx';

const PHOTOS = [
  {
    scene: 1,
    text: 'Le jour, on sèche presque les cours et on mange du curry dans un café de Yongen-Jaya.',
    shape: 'polygon(2% 6%, 97% 0, 100% 92%, 0 100%)',
    place: 'lg:col-span-7',
  },
  {
    scene: 2,
    text: 'Le soir, on entre par effraction dans la tête des adultes corrompus.',
    shape: 'polygon(0 0, 100% 8%, 95% 100%, 4% 94%)',
    place: 'lg:col-span-5 lg:mt-24',
  },
  {
    scene: 5,
    text: 'Et chaque écran, même celui de fin de combat, a l’air d’une affiche.',
    shape: 'polygon(5% 4%, 100% 0, 97% 97%, 0 92%)',
    place: 'lg:col-span-8 lg:col-start-3 lg:-mt-10',
  },
];

export default function Persona5Page() {
  return (
    <div className="p5 overflow-x-clip">
      <header className="relative h-screen min-h-[38rem] overflow-hidden bg-black">
        <img
          src={MEDIA.p5r.hero}
          alt="Joker et les Voleurs fantômes"
          className="absolute inset-0 h-full w-full object-cover object-[74%_50%]"
        />
        <span
          aria-hidden="true"
          className="p5-burst p5-spin absolute -bottom-[42vmin] -left-[34vmin] h-[120vmin] w-[120vmin] bg-[#e60012]"
        />
        <span aria-hidden="true" className="p5-dots absolute inset-0" />
        <div className="absolute bottom-[14vh] left-5 sm:left-12">
          <h1>
            <GameLogo id="p5r" alt="Persona 5 Royal" className="w-[min(70vw,30rem)]" />
          </h1>
          <p className="mt-4 max-w-lg -rotate-2 bg-black px-5 py-3 text-2xl leading-snug sm:text-3xl">
            Des lycéens qui volent des cœurs, et l’interface la plus insolente jamais dessinée.
          </p>
        </div>
      </header>

      <section
        className="p5-tear-top relative bg-[#e60012] pt-[11vw] pb-32"
        aria-labelledby="p5-card"
      >
        <span aria-hidden="true" className="p5-dots absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-12">
          <h2 id="p5-card">La carte de visite</h2>
          <p className="mt-6 mb-12 max-w-xl text-2xl leading-snug">
            On prévient toujours avant de voler un cœur. Choisis ta cible, choisis son vice, et
            préviens-la.
          </p>
          <CallingCard />
        </div>
      </section>

      <section
        className="p5-tear-top relative bg-black pt-[10vw] pb-32"
        aria-labelledby="p5-battle"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-12">
          <h2 id="p5-battle" className="!bg-[#e60012]">
            Encore un tour
          </h2>
          <p className="mt-6 mb-10 max-w-xl text-2xl leading-snug">
            Trouve la faiblesse de chaque Ombre. Quand elles sont toutes à terre, il n’y a plus qu’à
            finir en beauté.
          </p>
          <AllOutAttack />
        </div>
      </section>

      <section className="p5-tear-top bg-white pt-[10vw] pb-28 text-black" aria-label="Le jeu">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-12 lg:grid-cols-12">
          {PHOTOS.map(({ scene, text, shape, place }) => (
            <Reveal key={scene} className={place}>
              <figure className="p5-photo relative">
                <div className="bg-black p-3" style={{ clipPath: shape }}>
                  <img
                    src={sceneOf('p5r', scene)}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                    style={{ clipPath: shape }}
                  />
                </div>
                <figcaption className="relative -mt-8 ml-[4%] max-w-md -rotate-1 bg-[#e60012] px-5 py-3 text-xl leading-snug text-white">
                  {text}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
      <GameFooter id="p5r" credit="ATLUS, SEGA" />
    </div>
  );
}
