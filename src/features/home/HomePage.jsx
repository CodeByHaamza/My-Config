import { asset } from '@/shared/lib/asset.js';
import { Suspense, lazy, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GAMES, HARDWARE, PERIPHERALS } from '@/shared/siteMap.js';
import { useMode3D } from '@/shared/hooks/useMode3D.js';

const DeskStage = lazy(() => import('./scenes/DeskStage.jsx'));

const STOPS = [
  {
    at: [0.19, 0.35],
    path: '/composants',
    title: 'La machine',
    text: 'Huit pièces à démonter en défilant. La carte graphique dessine sous tes yeux, le disque dur s’ouvre, l’alimentation crache des éclairs.',
    cta: 'Ouvrir le boîtier',
    items: HARDWARE,
  },
  {
    at: [0.43, 0.6],
    path: '/peripheriques',
    title: 'Sous les mains',
    text: 'Tape sur ton clavier, le mien réagit. Branche ta manette, elle s’affiche. Les DPI et les hertz se testent pour de vrai.',
    cta: 'Essayer le matériel',
    items: PERIPHERALS,
  },
  {
    at: [0.68, 0.82],
    path: '/jeux',
    title: 'Douze mondes',
    text: 'Pirater Night City, envoyer une carte de visite aux Voleurs Fantômes, déployer le bâton de Wukong. Chaque jeu a ses règles.',
    cta: 'Choisir un jeu',
    items: GAMES,
  },
  {
    at: [0.9, 1],
    path: '/logiciels',
    title: 'Et le reste du temps',
    text: 'Le code, la 3D, le terminal : un petit bureau à fouiller, fenêtre par fenêtre.',
    cta: 'Allumer le bureau',
  },
];

function Stop({ progress, stop }) {
  const [from, to] = stop.at;
  const last = to === 1;
  const range = last
    ? [0, from - 0.04, from + 0.01, 1]
    : [0, from - 0.04, from + 0.01, to - 0.01, to + 0.03, 1];
  const opacity = useTransform(progress, range, last ? [0, 0, 1, 1] : [0, 0, 1, 1, 0, 0]);
  const visibility = useTransform(progress, (p) =>
    p < from - 0.04 || (!last && p > to + 0.03) ? 'hidden' : 'visible',
  );
  return (
    <motion.section
      style={{ opacity, visibility }}
      className="absolute top-1/2 left-6 max-w-md -translate-y-1/2 sm:left-10 lg:left-16"
    >
      <Pitch stop={stop} />
    </motion.section>
  );
}

function Pitch({ stop }) {
  return (
    <>
      <h2 className="font-display text-5xl text-white uppercase sm:text-6xl">{stop.title}</h2>
      <p className="mt-5 leading-relaxed text-pretty text-slate-300">{stop.text}</p>
      <Link
        to={stop.path}
        className="mt-6 inline-block bg-accent px-6 py-3 font-bold text-ink transition-transform hover:-translate-y-0.5"
      >
        {stop.cta}
      </Link>
      {stop.items && (
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
          {stop.items.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                className="text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-accent"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Headline() {
  return (
    <>
      <h1 className="font-display hero-in text-[clamp(2.2rem,11.9vw,13rem)] leading-[0.8] whitespace-nowrap text-white uppercase">
        My Config
      </h1>
      <p
        className="hero-in mt-5 max-w-lg text-lg text-pretty text-slate-300"
        style={{ animationDelay: '160ms' }}
      >
        Mon PC, mes périphériques et mes jeux, modélisés à l’échelle et démontables.
      </p>
    </>
  );
}

// Version légère (mobile, sans WebGL ou mouvements réduits).
function StaticHome() {
  const art = ['case_shadow_base', 'kb_azoth_96', null, 'monitor_red_eagle'];
  return (
    <div className="px-6 pt-24 pb-20">
      <Headline />
      <img
        src={asset('/assets/posters/case_shadow_base.webp')}
        alt="Le boîtier du PC"
        className="mt-6 w-full"
      />
      {STOPS.map((stop, i) => (
        <section key={stop.path} className="mt-16 border-t border-line pt-10">
          {i > 0 && (
            <img
              src={art[i] ? asset(`/assets/posters/${art[i]}.webp`) : GAMES[2].hero}
              alt=""
              loading="lazy"
              className="mb-6 w-full"
            />
          )}
          <Pitch stop={stop} />
        </section>
      ))}
    </div>
  );
}

export default function HomePage() {
  const section = useRef(null);
  const navigate = useNavigate();
  const { mode, still } = useMode3D();
  if (mode === 'poster' || still) return <StaticHome />;
  return <DeskTour section={section} navigate={navigate} />;
}

function DeskTour({ section, navigate }) {
  const { scrollYProgress: progress } = useScroll({
    target: section,
    offset: ['start start', 'end end'],
  });
  const headOpacity = useTransform(progress, [0, 0.05, 0.12, 1], [1, 1, 0, 0]);
  const headY = useTransform(progress, [0, 0.12, 1], [0, -90, -90]);

  return (
    <div ref={section} className="relative h-[620vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <Suspense fallback={null}>
          <DeskStage progress={progress} accent="#a6ff3d" onPick={navigate} />
        </Suspense>
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.9),transparent_52%)]"
          aria-hidden="true"
        />
        <motion.header
          style={{ opacity: headOpacity, y: headY }}
          className="pointer-events-none absolute inset-x-6 bottom-[6vh] sm:inset-x-10 lg:inset-x-16"
        >
          <Headline />
        </motion.header>
        {STOPS.map((stop) => (
          <Stop key={stop.path} stop={stop} progress={progress} />
        ))}
        <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/10" aria-hidden="true">
          <motion.div className="h-full origin-left bg-accent" style={{ scaleX: progress }} />
        </div>
      </div>
    </div>
  );
}
