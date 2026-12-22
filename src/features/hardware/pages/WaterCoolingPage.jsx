import { lazy } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import CoolingLoop from '@/features/hardware/components/CoolingLoop.jsx';
import CoolingCompare from '@/features/hardware/components/CoolingCompare.jsx';
import PumpScreenSim from '@/features/hardware/components/PumpScreenSim.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { wcHero, wcSpecs } from '@/features/hardware/data/watercooling.js';

const CoolingStage = lazy(() => import('@/features/hardware/scenes/CoolingStage.jsx'));
const PAGE = byId(HARDWARE, 'watercooling');

const SECTIONS = [
  { id: 'loop', label: 'Circuit de refroidissement' },
  { id: 'screen', label: 'Écran de la pompe' },
  { id: 'compare', label: 'Face au ventirad' },
  { id: 'specs', label: 'Caractéristiques' },
];

export default function WaterCoolingPage() {
  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero page={PAGE} hero={wcHero} acts={ACTS.watercooling} Stage={CoolingStage} />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Signature : circuit de refroidissement ── */}
        <section id="loop" className="mt-28 scroll-mt-24" aria-labelledby="wc-loop-title">
          <Reveal>
            <SectionHeading id="wc-loop-title" title="Le circuit, en direct" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La <TermTip term="pompe">pompe</TermTip> fait circuler le liquide : il se réchauffe
              sur le CPU, puis le <TermTip term="radiateur">radiateur</TermTip> l&apos;évacue
              dehors.
              <br />
              Choisis une charge et regarde la température se stabiliser.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <CoolingLoop />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  Un processeur qui chauffe trop se « bride » tout seul (throttling) pour ne pas
                  griller, et perd en performances. Le rôle du watercooling : garder assez de marge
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
        <section id="screen" className="mt-28 scroll-mt-24" aria-labelledby="wc-screen-title">
          <Reveal>
            <SectionHeading id="wc-screen-title" title="Personnalise l'écran" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La pompe embarque un vrai <TermTip term="ecranAmoled">écran AMOLED</TermTip>, on y
              affiche ce qu&apos;on veut.
              <br />
              Essaie avec ton propre GIF : voilà ce que ça donnerait sur le bloc-pompe.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <PumpScreenSim />
            </div>
          </Reveal>
        </section>

        {/* ── Face au ventirad ── */}
        <section id="compare" className="mt-28 scroll-mt-24" aria-labelledby="wc-compare-title">
          <Reveal>
            <SectionHeading id="wc-compare-title" title="Pourquoi pas un ventirad ?" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Un refroidisseur à air classique aurait-il suffi ?
              <br />
              Avec un CPU de 170 W, la marge thermique fait toute la différence.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <CoolingCompare />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  Plus un refroidisseur garde le CPU loin des 95 °C, plus celui-ci peut tenir ses
                  fréquences boost longtemps, et moins les ventilateurs ont besoin de hurler.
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
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="wc-specs-title">
          <Reveal>
            <SectionHeading id="wc-specs-title" title="Caractéristiques" />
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
      </div>
      <PageNav
        items={HARDWARE}
        current="watercooling"
        hub="/composants"
        hubTitle="Tous les composants"
      />
    </div>
  );
}
