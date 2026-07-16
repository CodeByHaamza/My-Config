import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import MoboAssembly from '../../components/MoboAssembly.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { moboHero, moboSpecs } from '../../data/mobo.js';

const MoboModel3D = lazy(() => import('../../components/MoboModel3D.jsx'));

const SECTIONS = [
  { id: 'assembly', label: 'Assemblage du PC' },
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

// Fallback mobile : photo produit légère (aucun three.js).
function MobileHeroVisual() {
  return (
    <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <img
        src="/assets/images/gigabyte_b850_aorus_elite_wifi7.webp"
        alt="Carte mère GIGABYTE B850 AORUS ELITE WIFI7"
        className="max-h-full max-w-full object-contain"
        loading="lazy"
      />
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

export default function MoboPage() {
  const isMobile = useIsMobile();
  useMouseParallax();

  return (
    <div className="relative overflow-hidden">
      <div
        className="glow-orb parallax-orb glow-orb-violet -top-20 right-[10%] h-96 w-96"
        aria-hidden="true"
      />
      <div
        className="glow-orb parallax-orb-strong glow-orb-cyan top-[30rem] -left-32 h-80 w-80"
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
            / Carte mère
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {moboHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags acronym={moboHero.acronym} term={moboHero.term} price={moboHero.price} />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {moboHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {moboHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
          >
            {moboHero.punchline}
          </p>

          <div
            className="hero-in relative mt-8 h-[26rem] sm:h-[34rem]"
            style={{ animationDelay: '400ms' }}
          >
            <div
              className="absolute inset-x-[15%] top-1/2 h-1/2 -translate-y-1/2 rounded-full bg-violet-500/15 blur-3xl"
              aria-hidden="true"
            />
            {isMobile ? (
              <MobileHeroVisual />
            ) : (
              <Suspense fallback={<HeroFallback />}>
                <MoboModel3D />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              Modèle ATX illustratif (B550 Strix — notre B850 AORUS a la même architecture) —
              glisser pour tourner
            </p>
          )}
        </header>

        {/* ── Signature : l'assemblage ── */}
        <section id="assembly" className="mt-20 scroll-mt-24" aria-labelledby="mobo-assembly-title">
          <Reveal>
            <SectionHeading
              id="mobo-assembly-title"
              kicker="01 · Démo"
              title="Tout se branche sur elle"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Vue du dessus : la carte mère nue, ses <TermTip term="socket">emplacements</TermTip>{' '}
              qui attendent.
              <br />
              Assemble le PC et regarde chaque pièce trouver sa place — puis discuter avec les
              autres.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <MoboAssembly />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  La carte mère ne calcule rien elle-même : c&apos;est l&apos;autoroute et le
                  standard téléphonique du PC. Le <TermTip term="chipset">chipset</TermTip> dirige
                  le trafic, les pistes de cuivre transportent données et courant.
                </p>
                <p>
                  Son choix décide de tout le reste : quel processeur (socket), quelle mémoire,
                  combien de SSD, et quelles évolutions possibles dans 5 ans.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="mobo-specs-title">
          <Reveal>
            <SectionHeading
              id="mobo-specs-title"
              kicker="02 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {moboSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Là, je ne me suis pas pris la tête : j&apos;ai cherché quelque chose de joli,
            performant, rapide, avec les bonnes prises adaptées à mon setup.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="mobo" />
      </div>
    </div>
  );
}
