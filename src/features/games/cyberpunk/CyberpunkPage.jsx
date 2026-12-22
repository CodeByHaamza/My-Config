import { asset } from '@/shared/lib/asset.js';
import '@fontsource/chakra-petch/400.css';
import '@fontsource/chakra-petch/700.css';
import './cyberpunk.css';
import { useEffect, useRef, useState } from 'react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import Reveal from '@/shared/ui/Reveal.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import BreachProtocol from './BreachProtocol.jsx';
import Braindance from './Braindance.jsx';

const HERO = MEDIA.cyberpunk.hero;
const NIGHT = sceneOf('cyberpunk', 2);

function Typed({ text }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (length >= text.length) return undefined;
    const timer = setTimeout(() => setLength((n) => n + 1), length === 0 ? 700 : 38);
    return () => clearTimeout(timer);
  }, [length, text]);
  return (
    <span className="cp-caret" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, length)}</span>
    </span>
  );
}

function Hero() {
  const section = useRef(null);
  const pinned = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) =>
    pinned.current?.style.setProperty('--p', p),
  );

  return (
    <header ref={section} className="relative h-[230vh]">
      <div ref={pinned} className="sticky top-0 h-screen overflow-hidden bg-[#fcee0a]">
        <img
          src={HERO}
          alt="V, de dos, devant Night City"
          className="absolute inset-0 h-full w-full object-cover object-[62%_40%]"
        />
        <span
          className="cp-glitch"
          style={{ backgroundImage: `url(${HERO})` }}
          aria-hidden="true"
        />
        <span
          className="cp-glitch"
          style={{ backgroundImage: `url(${HERO})` }}
          aria-hidden="true"
        />
        <div className="absolute bottom-[9vh] left-5 max-w-[92vw] sm:left-12">
          <h1 className="cp-cut inline-block bg-[#0a0a0c] px-7 py-7 sm:px-10 sm:py-9">
            <GameLogo id="cyberpunk" alt="Cyberpunk 2077" className="w-[min(74vw,34rem)]" />
          </h1>
          <p className="mt-5 text-2xl font-bold sm:text-3xl">
            <Typed text="La ville s’allume. Reste connecté." />
          </p>
        </div>
        <div aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <div
              key={i}
              className="cp-slice"
              style={{ '--i': i, '--s': i % 2 ? 1 : -1, '--d': 0.08 + ((i * 7) % 10) * 0.045 }}
            >
              <img src={NIGHT} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <p
          className="absolute inset-x-5 bottom-[12vh] max-w-3xl text-4xl leading-[1.05] font-bold text-white sm:left-12 sm:text-6xl"
          style={{ opacity: 'calc((var(--p, 0) - 0.78) * 8)' }}
        >
          Night City ne dort pas. Ma carte graphique non plus.
        </p>
      </div>
    </header>
  );
}

export default function CyberpunkPage() {
  const [breach, setBreach] = useState(0);

  return (
    <div className="cp" data-breach={breach}>
      <Hero />
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
        <section aria-labelledby="cp-breach">
          <h2 id="cp-breach">Casse-code</h2>
          <p className="mt-4 mb-8 max-w-xl text-xl">
            Un puzzle dans l’esprit du piratage à Night City. Réussis les trois séquences et la page
            change de camp.
          </p>
          <BreachProtocol onBreach={setBreach} />
          {breach === 3 && (
            <p className="cp-cut mt-6 bg-[#ff003c] p-6 text-2xl font-bold text-white" role="status">
              Fichier récupéré : RTX 5080, DLSS 4 et path tracing, sur un écran 4K à 144 Hz. C’est
              avec ça que je me balade à Night City.
            </p>
          )}
        </section>

        <section className="mt-32" aria-labelledby="cp-bd">
          <h2 id="cp-bd">Braindance</h2>
          <p className="mt-4 mb-8 max-w-xl text-xl">
            Rembobine l’enregistrement et change de calque pour voir ce que l’œil a raté.
          </p>
          <Reveal>
            <Braindance />
          </Reveal>
        </section>

        <section className="mt-32" aria-labelledby="cp-rt">
          <h2 id="cp-rt">Le vrai test</h2>
          <p className="mt-4 mb-8 max-w-xl text-xl">
            Chaque néon éclaire vraiment la rue. C’est le jeu qui a justifié la carte graphique.
          </p>
          <Reveal className="cp-cut">
            <ReactCompareSlider
              itemOne={
                <ReactCompareSliderImage
                  src={asset('/assets/images/rtx/cyberpunk_rtx_off.webp')}
                  alt="Sans ray tracing"
                />
              }
              itemTwo={
                <ReactCompareSliderImage
                  src={asset('/assets/images/rtx/cyberpunk_rtx_on.webp')}
                  alt="Avec ray tracing"
                />
              }
            />
          </Reveal>
          <p className="mt-3 flex justify-between text-lg font-bold">
            <span>RTX coupé</span>
            <span>RTX activé</span>
          </p>
        </section>
      </div>
      <GameFooter id="cyberpunk" credit="CD PROJEKT RED et NVIDIA" />
    </div>
  );
}
