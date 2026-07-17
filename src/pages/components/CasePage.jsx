import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import CaseShowcase from '../../components/CaseShowcase.jsx';
import AirflowSim from '../../components/AirflowSim.jsx';
import ClearanceChecker from '../../components/ClearanceChecker.jsx';
import CaseGlassArgb from '../../components/CaseGlassArgb.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { caseHero, caseSpecs, caseIO } from '../../data/caseData.js';

const CaseModel3D = lazy(() => import('../../components/CaseModel3D.jsx'));

const SECTIONS = [
  { id: 'showcase', label: 'La vitrine' },
  { id: 'airflow', label: 'Le flux d’air' },
  { id: 'fit', label: 'Tout rentre ?' },
  { id: 'argb', label: 'Éclairage ARGB' },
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

// Fallback mobile : silhouette de boîtier stylisée en CSS, aucun three.js.
function MobileHeroVisual() {
  return (
    <div
      className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
      role="img"
      aria-label="Illustration stylisée du boîtier be quiet! Shadow Base 800 FX"
    >
      <div className="relative h-52 w-32 rounded-lg border-2 border-slate-600 bg-[#12151c] shadow-[0_0_40px_rgba(168,85,247,0.3)]">
        <div className="absolute inset-2 rounded border border-white/10 bg-gradient-to-br from-violet-500/10 to-cyan-500/10" />
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute right-3 h-6 w-6 rounded-full border-2 border-cyan-400/50"
            style={{ top: `${14 + i * 28}%` }}
          />
        ))}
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

export default function CasePage() {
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
            / Boîtier
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {caseHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags acronym={caseHero.acronym} term={caseHero.term} price={caseHero.price} />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {caseHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {caseHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
          >
            {caseHero.punchline}
          </p>

          <div
            className="hero-in relative mt-8 h-[24rem] sm:h-[30rem]"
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
                <CaseModel3D />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              PC complet monté (illustratif) — glisser pour tourner autour du build
            </p>
          )}
        </header>

        {/* ── Signature 1 : la vitrine ── */}
        <section id="showcase" className="mt-20 scroll-mt-24" aria-labelledby="case-showcase-title">
          <Reveal>
            <SectionHeading
              id="case-showcase-title"
              kicker="01 · La vitrine"
              title="Tout le build, derrière le verre"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Le boîtier n’a d’intérêt qu’habité : voici les 7 pièces à leur place.
              <br />
              Clique n’importe quel composant pour revoir sa page dédiée.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CaseShowcase />
            </div>
          </Reveal>
        </section>

        {/* ── Signature 2 : le flux d'air ── */}
        <section id="airflow" className="mt-20 scroll-mt-24" aria-labelledby="case-airflow-title">
          <Reveal>
            <SectionHeading
              id="case-airflow-title"
              kicker="02 · Refroidissement"
              title="Comment l’air circule"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La façade <TermTip term="airflowMesh">mesh</TermTip> laisse entrer l’air frais ; les
              ventilos le poussent à travers les composants et l’air chaud ressort en haut.
              <br />
              Change de mode et regarde bruit et températures évoluer.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <AirflowSim />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  Trois ventilos aspirent en façade, un seul expulse à l’arrière : l’intérieur est
                  en <TermTip term="pressionPositive">pression positive</TermTip>, donc l’air
                  n’entre que par les filtres — beaucoup moins de poussière.
                </p>
                <p>
                  Tout l’enjeu d’un boîtier be quiet!, c’est ce compromis : garder les composants au
                  frais tout en restant à peine audible (
                  <TermTip term="decibel">quelques décibels</TermTip>).
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Secondaire : dégagements ── */}
        <section id="fit" className="mt-20 scroll-mt-24" aria-labelledby="case-fit-title">
          <Reveal>
            <SectionHeading
              id="case-fit-title"
              kicker="03 · Compatibilité"
              title="Est-ce que tout rentre ?"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Un grand tour, ça sert à ça : de la place pour les plus grosses pièces, avec de la
              marge.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <ClearanceChecker />
            </div>
          </Reveal>
        </section>

        {/* ── Secondaire : ARGB + façade ── */}
        <section id="argb" className="mt-20 scroll-mt-24" aria-labelledby="case-argb-title">
          <Reveal>
            <SectionHeading
              id="case-argb-title"
              kicker="04 · Personnalisation"
              title="La vitre s’allume"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La vraie raison de la vitre teintée : voir ses composants… et son{' '}
              <TermTip term="argb">ARGB</TermTip>. Choisis un effet et une couleur.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CaseGlassArgb />
            </div>
          </Reveal>

          {/* Façade : ports I/O */}
          <Reveal delay={200} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-pink-400 uppercase">
                En façade — tout à portée de main
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {caseIO.map(({ port, desc }) => (
                  <div
                    key={port}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5"
                  >
                    <p className="text-sm font-bold text-white">{port}</p>
                    <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="case-specs-title">
          <Reveal>
            <SectionHeading
              id="case-specs-title"
              kicker="05 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {caseSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Un beau boîtier noir, comme le thème de ma chambre, avec du RGB — et surtout une vitre
            transparente, parce que je veux voir l’ensemble de mes composants une fois montés. C’est
            la pièce qui donne son visage à tout le build.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="boitier" />
      </div>
    </div>
  );
}
