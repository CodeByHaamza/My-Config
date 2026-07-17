import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import PowerFlow from '../../components/PowerFlow.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { psuHero, psuSpecs } from '../../data/psu.js';

const PsuModel3D = lazy(() => import('../../components/PsuModel3D.jsx'));

const SECTIONS = [
  { id: 'flow', label: 'Distribution électrique' },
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

// Fallback mobile : visuel CSS léger, aucun chargement three.js.
function MobileHeroVisual() {
  return (
    <div
      className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
      role="img"
      aria-label="Illustration stylisée d'un bloc d'alimentation avec son éclair de puissance"
    >
      <div className="flex h-28 w-44 items-center justify-center rounded-lg border border-slate-700 bg-[#171a21] shadow-[0_0_40px_rgba(34,211,238,0.3)]">
        <svg viewBox="0 0 24 24" className="h-16 w-16" fill="#22d3ee" aria-hidden="true">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
        </svg>
      </div>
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

export default function PsuPage() {
  const isMobile = useIsMobile();
  useMouseParallax();

  return (
    <div className="relative overflow-hidden">
      <div
        className="glow-orb parallax-orb glow-orb-cyan -top-20 right-[10%] h-96 w-96"
        aria-hidden="true"
      />
      <div
        className="glow-orb parallax-orb-strong glow-orb-violet top-[30rem] -left-32 h-80 w-80"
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
            / Alimentation
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {psuHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags acronym={psuHero.acronym} term={psuHero.term} price={psuHero.price} />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {psuHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {psuHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
          >
            {psuHero.punchline}
          </p>

          <div
            className="hero-in relative mt-8 h-[24rem] sm:h-[30rem]"
            style={{ animationDelay: '400ms' }}
          >
            <div
              className="absolute inset-x-[15%] top-1/2 h-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-3xl"
              aria-hidden="true"
            />
            {isMobile ? (
              <MobileHeroVisual />
            ) : (
              <Suspense fallback={<HeroFallback />}>
                <PsuModel3D />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              Modèle ATX illustratif (le ROG Strix 1000P n’a pas de modèle libre) — glisser pour
              tourner
            </p>
          )}
        </header>

        {/* ── Signature : distribution électrique ── */}
        <section id="flow" className="mt-20 scroll-mt-24" aria-labelledby="psu-flow-title">
          <Reveal>
            <SectionHeading
              id="psu-flow-title"
              kicker="01 · Démo"
              title="D’où vient le courant ?"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              L’alim tire le courant de la prise, le convertit, et le répartit vers chaque pièce.
              <br />
              Choisis un scénario de charge et regarde la{' '}
              <TermTip term="wattage">puissance</TermTip> circuler — et la réserve qu’il reste.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <PowerFlow />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  On additionne la consommation de tous les composants, et l’alimentation doit
                  pouvoir fournir plus — jamais juste. Ici ~690 W de pic pour 1000 W disponibles :
                  environ 30 % de marge.
                </p>
                <p>
                  Cette réserve, ce n’est pas du gaspillage : une alim qui tourne à 60-70 % de sa
                  capacité reste dans sa zone de meilleur{' '}
                  <TermTip term="rendement80plus">rendement</TermTip>, chauffe peu, dure plus
                  longtemps, et encaisse les pics du GPU sans coupure.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="psu-specs-title">
          <Reveal>
            <SectionHeading
              id="psu-specs-title"
              kicker="02 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {psuSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            J’ai essayé de prendre une alimentation capable d’assumer toute ma grosse config, sans
            être juste. Une bonne réserve, une certification élevée et 10 ans de garantie : c’est la
            pièce qu’on ne veut jamais avoir à remplacer.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="alim" />
      </div>
    </div>
  );
}
