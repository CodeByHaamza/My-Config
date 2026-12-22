import PartHero from '@/shared/layout/PartHero.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import { PERIPHERALS, byId } from '@/shared/siteMap.js';
import { DEVICES } from './data.js';

// Page type d'un périphérique : scène 3D, ateliers, fiche, avis, voisins.
export default function DevicePage({ id, Stage, labs }) {
  const page = byId(PERIPHERALS, id);
  const { hero, acts, specs, why } = DEVICES[id];
  const sections = [
    ...labs.map(({ id: labId, nav }) => ({ id: labId, label: nav })),
    {
      id: 'specs',
      label: 'Caractéristiques',
    },
  ];

  return (
    <div className="relative">
      <SectionNav sections={sections} />
      <PartHero page={page} hero={hero} acts={acts} Stage={Stage} />
      <div className="mx-auto max-w-6xl px-6">
        {labs.map(({ id: labId, title, intro, Lab }) => (
          <section
            key={labId}
            id={labId}
            className="scroll-mt-24 pt-28"
            aria-labelledby={`${labId}-titre`}
          >
            <Reveal>
              <SectionHeading id={`${labId}-titre`} title={title}>
                {intro}
              </SectionHeading>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Lab />
            </Reveal>
          </section>
        ))}
        <section id="specs" className="scroll-mt-24 pt-28" aria-labelledby="specs-titre">
          <Reveal>
            <SectionHeading id="specs-titre" title="Caractéristiques" />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specs.map(([label, value, detail], i) => (
              <Reveal key={label} delay={(i % 3) * 80} className="h-full">
                <SpecCard label={label} value={value} detail={detail} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <WhyThisPart>{why}</WhyThisPart>
          </Reveal>
        </section>
      </div>
      <PageNav
        items={PERIPHERALS}
        current={id}
        hub="/peripheriques"
        hubTitle="Tous les périphériques"
      />
    </div>
  );
}
