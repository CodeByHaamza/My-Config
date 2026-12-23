import '@fontsource/cormorant-sc/500.css';
import './hollow.css';
import Reveal from '@/shared/ui/Reveal.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import CaveMap from './CaveMap.jsx';

const MOTES = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 61) % 100}%`,
  animationDuration: `${9 + ((i * 5) % 8)}s`,
  animationDelay: `${-((i * 7) % 13)}s`,
}));

const REGIONS = [
  {
    scene: 1,
    color: '#20345f',
    title: 'Dirtmouth',
    text: 'Un village presque vide, un réverbère, un banc. On y revient toujours.',
  },
  {
    scene: 2,
    color: '#0c4a3f',
    title: 'Vertchemin',
    text: 'Tout pousse, tout respire, et la moitié du décor essaie de te mordre.',
  },
  {
    scene: 3,
    color: '#1d2b5c',
    title: 'La Cité des larmes',
    text: 'Il pleut sous terre. On s’arrête pour écouter, et on oublie pourquoi on courait.',
  },
  {
    scene: 4,
    color: '#5a2f74',
    title: 'Le Pic de cristal',
    text: 'Ça brille, ça chante, et ça fait tomber dans le vide.',
  },
  {
    scene: 5,
    color: '#5d6a8f',
    title: 'Les Jardins de la Reine',
    text: 'Le plus bel endroit pour mourir trente fois de suite.',
  },
];

export default function HollowKnightPage() {
  return (
    <div className="hk">
      <header className="relative h-screen min-h-[36rem] overflow-hidden">
        <img
          src={MEDIA.hollow.hero}
          alt="Un petit chevalier masqué, son aiguillon à la main"
          className="absolute inset-0 h-full w-full object-cover object-[70%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04060d] via-transparent to-transparent" />
        {MOTES.map((style) => (
          <i key={style.left} className="hk-mote" style={style} aria-hidden="true" />
        ))}
        <div className="absolute inset-x-5 bottom-[9vh] sm:inset-x-14">
          <h1 className="hero-in">
            <GameLogo id="hollow" alt="Hollow Knight" className="w-[min(84vw,36rem)]" />
          </h1>
          <p className="hero-in mt-6 max-w-xl text-2xl leading-snug sm:text-3xl">
            Un royaume d’insectes, en ruine sous la terre. Personne ne t’explique rien, et c’est
            très bien comme ça.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-28 sm:px-8" aria-labelledby="hk-map">
        <h2 id="hk-map">La carte se mérite</h2>
        <p className="mt-5 mb-10 max-w-2xl text-2xl leading-snug">
          Ici, on ne sait pas où on est. On explore dans le noir, on retient, et le chemin ne
          s’écrit que lorsqu’on trouve enfin un banc.
        </p>
        <CaveMap />
      </section>
      <section aria-label="La descente">
        {REGIONS.map(({ scene, color, title, text }, i) => (
          <article
            key={scene}
            className="hk-region overflow-hidden px-5 py-[9vh] sm:px-14"
            style={{ '--region': color, '--side': i % 2 ? '30%' : '70%' }}
          >
            <Reveal>
              <div
                className={`mx-auto flex max-w-[96rem] flex-col items-center gap-8 md:gap-16 ${i % 2 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <img
                  src={sceneOf('hollow', scene)}
                  alt=""
                  loading="lazy"
                  className="aspect-video w-full object-cover md:w-[62%]"
                />
                <div className="md:w-[34%]">
                  <h2>{title}</h2>
                  <p className="mt-5 text-2xl leading-snug">{text}</p>
                </div>
              </div>
            </Reveal>
          </article>
        ))}
      </section>
      <GameFooter id="hollow" credit="Team Cherry" />
    </div>
  );
}
