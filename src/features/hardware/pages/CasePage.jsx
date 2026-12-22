import { lazy } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import BuildExplorer from '@/features/hardware/components/BuildExplorer.jsx';
import AirflowSim from '@/features/hardware/components/AirflowSim.jsx';
import ClearanceChecker from '@/features/hardware/components/ClearanceChecker.jsx';
import CaseGlassArgb from '@/features/hardware/components/CaseGlassArgb.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { caseHero, caseSpecs, caseIO } from '@/features/hardware/data/caseData.js';

const CaseStage = lazy(() => import('@/features/hardware/scenes/CaseStage.jsx'));
const PAGE = byId(HARDWARE, 'boitier');

const INSIDE = HARDWARE.filter(({ id }) => id !== 'boitier');

const SECTIONS = [
  { id: 'showcase', label: 'La vitrine' },
  { id: 'airflow', label: 'Le flux d’air' },
  { id: 'fit', label: 'Tout rentre ?' },
  { id: 'argb', label: 'Éclairage ARGB' },
  { id: 'specs', label: 'Caractéristiques' },
];

export default function CasePage() {
  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero page={PAGE} hero={caseHero} acts={ACTS.case} Stage={CaseStage} />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Signature 1 : la vitrine ── */}
        <section id="showcase" className="mt-28 scroll-mt-24" aria-labelledby="case-showcase-title">
          <Reveal>
            <SectionHeading id="case-showcase-title" title="Tout le build, derrière le verre" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Le boîtier n’a d’intérêt qu’habité : voici les 7 pièces à leur place.
              <br />
              Clique n’importe quel composant pour revoir sa page dédiée.
            </p>
          </Reveal>
          <BuildExplorer items={INSIDE} className="mt-8 lg:h-[46rem]" />
        </section>

        {/* ── Signature 2 : le flux d'air ── */}
        <section id="airflow" className="mt-28 scroll-mt-24" aria-labelledby="case-airflow-title">
          <Reveal>
            <SectionHeading id="case-airflow-title" title="Comment l’air circule" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La façade <TermTip term="airflowMesh">mesh</TermTip> laisse entrer l’air frais ; les
              ventilos le poussent à travers les composants et l’air chaud ressort en haut.
              <br />
              Change de mode et regarde bruit et températures évoluer.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <AirflowSim />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  Trois ventilos aspirent en façade, un seul expulse à l’arrière : l’intérieur est
                  en <TermTip term="pressionPositive">pression positive</TermTip>, donc l’air
                  n’entre que par les filtres, beaucoup moins de poussière.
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
        <section id="fit" className="mt-28 scroll-mt-24" aria-labelledby="case-fit-title">
          <Reveal>
            <SectionHeading id="case-fit-title" title="Est-ce que tout rentre ?" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Un grand tour, ça sert à ça : de la place pour les plus grosses pièces, avec de la
              marge.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <ClearanceChecker />
            </div>
          </Reveal>
        </section>

        {/* ── Secondaire : ARGB + façade ── */}
        <section id="argb" className="mt-28 scroll-mt-24" aria-labelledby="case-argb-title">
          <Reveal>
            <SectionHeading id="case-argb-title" title="La vitre s’allume" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La vraie raison de la vitre teintée : voir ses composants… et son{' '}
              <TermTip term="argb">ARGB</TermTip>. Choisis un effet et une couleur.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <CaseGlassArgb />
            </div>
          </Reveal>

          {/* Façade : ports I/O */}
          <Reveal delay={200} className="mt-6">
            <div className="border-t border-line pt-8">
              <p className="text-sm font-bold tracking-[0.2em] text-accent uppercase">
                En façade, tout à portée de main
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {caseIO.map(({ port, desc }) => (
                  <div
                    key={port}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5"
                  >
                    <p className="text-sm font-bold text-white">{port}</p>
                    <p className="text-sm text-muted">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="case-specs-title">
          <Reveal>
            <SectionHeading id="case-specs-title" title="Caractéristiques" />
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
            Un beau boîtier noir, comme le thème de ma chambre, avec du RGB, et surtout une vitre
            transparente, parce que je veux voir l’ensemble de mes composants une fois montés. C’est
            la pièce qui donne son visage à tout le build.
          </WhyThisPart>
        </Reveal>
      </div>
      <PageNav
        items={HARDWARE}
        current="boitier"
        hub="/composants"
        hubTitle="Tous les composants"
      />
    </div>
  );
}
