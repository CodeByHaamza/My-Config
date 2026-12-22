import { lazy } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import PowerFlow from '@/features/hardware/components/PowerFlow.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { psuHero, psuSpecs } from '@/features/hardware/data/psu.js';

const PsuStage = lazy(() => import('@/features/hardware/scenes/PsuStage.jsx'));
const PAGE = byId(HARDWARE, 'alim');

const SECTIONS = [
  { id: 'flow', label: 'Distribution électrique' },
  { id: 'specs', label: 'Caractéristiques' },
];

export default function PsuPage() {
  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero page={PAGE} hero={psuHero} acts={ACTS.psu} Stage={PsuStage} />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Signature : distribution électrique ── */}
        <section id="flow" className="mt-28 scroll-mt-24" aria-labelledby="psu-flow-title">
          <Reveal>
            <SectionHeading id="psu-flow-title" title="D’où vient le courant ?" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              L’alim tire le courant de la prise, le convertit, et le répartit vers chaque pièce.
              <br />
              Choisis un scénario de charge et regarde la{' '}
              <TermTip term="wattage">puissance</TermTip> circuler, et la réserve qu’il reste.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <PowerFlow />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  On additionne la consommation de tous les composants, et l’alimentation doit
                  pouvoir fournir plus, jamais juste. Ici ~690 W de pic pour 1000 W disponibles :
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
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="psu-specs-title">
          <Reveal>
            <SectionHeading id="psu-specs-title" title="Caractéristiques" />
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
      </div>
      <PageNav items={HARDWARE} current="alim" hub="/composants" hubTitle="Tous les composants" />
    </div>
  );
}
