import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import CoolingLoop from '../../components/CoolingLoop.jsx';
import CoolingCompare from '../../components/CoolingCompare.jsx';
import PumpScreenSim from '../../components/PumpScreenSim.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { wcHero, wcSpecs } from '../../data/watercooling.js';

const WaterCoolingModel3D = lazy(() => import('../../components/WaterCoolingModel3D.jsx'));

const SECTIONS = [
  { id: 'loop', label: 'Circuit de refroidissement' },
  { id: 'screen', label: 'Écran de la pompe' },
  { id: 'compare', label: 'Face au ventirad' },
  { id: 'specs', label: 'Caractéristiques' },
];

function HeroFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.02]"
      aria-hidden="true"
    >
      <p className="text-sm text-slate-400">Chargement du modèle 3D…</p>
    </div>
  );
}

// Fallback mobile : radiateur + 3 ventilateurs stylisés en CSS.
function MobileHeroVisual() {
  return (
    <div
      className="relative flex h-56 items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
      role="img"
      aria-label="Illustration stylisée du watercooling à triple ventilateur"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="flex h-16 w-16 items-center justify-center rounded-lg border border-slate-700 bg-[#0b1220]"
        >
          <span className="h-12 w-12 rounded-full border-4 border-teal-400 shadow-[0_0_16px_rgba(64,224,208,0.6)]" />
        </span>
      ))}
    </div>
  );
}

function SectionHeading({ id, kicker, title }) {
  return (
    <header>
      <p className="text-xs font-bold tracking-[0.25em] text-pink-400 uppercase">{kicker}</p>
      <h2 id={id} className="font-display mt-2 text-2xl font-bold text-white uppercase sm:text-3xl">
        {title}
      </h2>
    </header>
  );
}

export default function WaterCoolingPage() {
  const isMobile = useIsMobile();
  useMouseParallax();

  return (
    <div className="relative overflow-hidden">
      <div
        className="glow-orb parallax-orb glow-orb-cyan -top-20 right-[10%] h-96 w-96"
        aria-hidden="true"
      />
      <div
        className="glow-orb parallax-orb-strong glow-orb-pink top-[30rem] -left-32 h-80 w-80"
        aria-hidden="true"
      />

      <SectionNav sections={SECTIONS} />

      <div className="relative mx-auto max-w-5xl px-6 py-12">
        {/* ── Hero ── */}
        <header className="text-center">
          <p
            className="hero-in text-sm"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '0ms' }}
          >
            <Link to="/composants" className="hover:underline">
              Composants
            </Link>{' '}
            / Watercooling
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {wcHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags acronym={wcHero.acronym} term={wcHero.term} price={wcHero.price} />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {wcHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {wcHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
          >
            {wcHero.punchline}
          </p>

          <div
            className="hero-in relative mt-8 h-[24rem] sm:h-[30rem]"
            style={{ animationDelay: '400ms' }}
          >
            <div
              className="absolute inset-x-[15%] top-1/2 h-1/2 -translate-y-1/2 rounded-full bg-teal-500/15 blur-3xl"
              aria-hidden="true"
            />
            {isMobile ? (
              <MobileHeroVisual />
            ) : (
              <Suspense fallback={<HeroFallback />}>
                <WaterCoolingModel3D />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              Modèle stylisé d&apos;AIO triple ventilateur — glisser pour le faire tourner
            </p>
          )}
        </header>

        {/* ── Signature : circuit de refroidissement ── */}
        <section id="loop" className="mt-20 scroll-mt-24" aria-labelledby="wc-loop-title">
          <Reveal>
            <SectionHeading id="wc-loop-title" kicker="01 · Démo" title="Le circuit, en direct" />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La <TermTip term="pompe">pompe</TermTip> fait circuler le liquide : il se réchauffe
              sur le CPU, puis le <TermTip term="radiateur">radiateur</TermTip> l&apos;évacue
              dehors.
              <br />
              Choisis une charge et regarde la température se stabiliser.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CoolingLoop />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  Un processeur qui chauffe trop se « bride » tout seul (throttling) pour ne pas
                  griller — et perd en performances. Le rôle du watercooling : garder assez de marge
                  thermique pour que le CPU donne tout, tout le temps.
                </p>
                <p>
                  Un AIO 360 mm comme celui-ci a une grande surface de radiateur : il encaisse même
                  un Ryzen 9 à pleine charge en restant silencieux.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Écran de la pompe : personnalisation ── */}
        <section id="screen" className="mt-20 scroll-mt-24" aria-labelledby="wc-screen-title">
          <Reveal>
            <SectionHeading
              id="wc-screen-title"
              kicker="02 · À toi de jouer"
              title="Personnalise l'écran"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La pompe embarque un vrai <TermTip term="ecranAmoled">écran AMOLED</TermTip> — on y
              affiche ce qu&apos;on veut.
              <br />
              Essaie avec ton propre GIF : voilà ce que ça donnerait sur le bloc-pompe.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <PumpScreenSim />
            </div>
          </Reveal>
        </section>

        {/* ── Face au ventirad ── */}
        <section id="compare" className="mt-20 scroll-mt-24" aria-labelledby="wc-compare-title">
          <Reveal>
            <SectionHeading
              id="wc-compare-title"
              kicker="03 · Comparatif"
              title="Pourquoi pas un ventirad ?"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Un refroidisseur à air classique aurait-il suffi ?
              <br />
              Avec un CPU de 170 W, la marge thermique fait toute la différence.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CoolingCompare />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  Plus un refroidisseur garde le CPU loin des 95 °C, plus celui-ci peut tenir ses
                  fréquences boost longtemps — et moins les ventilateurs ont besoin de hurler.
                </p>
                <p>
                  Bonus de l&apos;AIO : la chaleur est expulsée directement hors du boîtier (au lieu
                  d&apos;y être soufflée), le socket reste dégagé, et l&apos;écran AMOLED fait le
                  show.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="wc-specs-title">
          <Reveal>
            <SectionHeading
              id="wc-specs-title"
              kicker="04 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wcSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Mon idée dès le départ : un watercooling avec un écran et du RGB, parce que c&apos;est
            juste beau. Tu peux mettre les animations que tu veux dessus, c&apos;est magnifique dans
            une config.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="watercooling" />
      </div>
    </div>
  );
}
