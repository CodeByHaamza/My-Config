import { asset } from '@/shared/lib/asset.js';
import { lazy, useState } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import LoadRace from '@/features/hardware/components/LoadRace.jsx';
import CapacityConverter from '@/features/hardware/components/CapacityConverter.jsx';
import SsdVsHdd from '@/features/hardware/components/SsdVsHdd.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { storageHero, storageSpecs, storageDevices } from '@/features/hardware/data/storage.js';

const StorageStage = lazy(() => import('@/features/hardware/scenes/StorageStage.jsx'));
const PAGE = byId(HARDWARE, 'stockage');

const POSTERS = { ssd: 'ssd_990_evo_plus', hdd: 'hdd_ironwolf' };

const SECTIONS = [
  { id: 'race', label: 'Course de chargement' },
  { id: 'duel', label: 'SSD vs HDD' },
  { id: 'capacity', label: 'Que faire de 12 To ?' },
  { id: 'specs', label: 'Caractéristiques' },
];

export default function StoragePage() {
  const [deviceId, setDeviceId] = useState('ssd');
  const device = storageDevices.find((d) => d.id === deviceId);

  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero
        key={deviceId}
        page={{ ...PAGE, poster: asset(`/assets/posters/${POSTERS[deviceId]}.webp`) }}
        hero={{ ...storageHero, punchline: device.punchline }}
        acts={ACTS[deviceId]}
        Stage={StorageStage}
        stageProps={{ device: deviceId }}
        extra={
          <div
            className="mt-5 inline-flex border border-line"
            role="group"
            aria-label="Choisir l'appareil affiché"
          >
            {storageDevices.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDeviceId(id)}
                aria-pressed={id === deviceId}
                className={`cursor-pointer px-5 py-2.5 text-sm font-bold transition-colors ${
                  id === deviceId ? 'bg-accent text-ink' : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        }
      />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Course de chargement ── */}
        <section id="race" className="mt-28 scroll-mt-24" aria-labelledby="st-race-title">
          <Reveal>
            <SectionHeading id="st-race-title" title="La course de chargement" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Le même gros jeu se lance sur trois supports : notre{' '}
              <TermTip term="nvme">SSD NVMe</TermTip>, un SSD SATA classique, et notre{' '}
              <TermTip term="hdd">disque dur</TermTip>.
              <br />
              Lance la course, les durées sont à l&apos;échelle des temps réels.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <LoadRace />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  Le SSD lit les données instantanément sur ses puces ; le disque dur doit attendre
                  que le bon endroit du plateau passe sous la tête de lecture, physiquement, comme
                  chercher un morceau sur un vinyle.
                </p>
                <p>
                  D&apos;où la règle : les jeux et Windows vivent sur le SSD, le disque dur sert de
                  grenier pour tout ce qu&apos;on n&apos;ouvre pas tous les jours.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Duel SSD vs HDD ── */}
        <section id="duel" className="mt-28 scroll-mt-24" aria-labelledby="st-duel-title">
          <Reveal>
            <SectionHeading id="st-duel-title" title="SSD vs HDD" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Pourquoi avoir les deux, si le SSD est tellement plus rapide ?
              <br />
              Parce qu&apos;ils ne jouent pas au même poste, critère par critère.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <SsdVsHdd />
            </div>
          </Reveal>
        </section>

        {/* ── Convertisseur 12 To ── */}
        <section id="capacity" className="mt-28 scroll-mt-24" aria-labelledby="st-cap-title">
          <Reveal>
            <SectionHeading id="st-cap-title" title="Que faire de 12 To ?" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              12 000 Go au total, mais concrètement ?
              <br />
              Convertis la capacité en choses de la vraie vie.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <CapacityConverter />
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="st-specs-title">
          <Reveal>
            <SectionHeading id="st-specs-title" title="Caractéristiques" />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {storageSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Je veux pouvoir tout stocker, même des animés qui ont duré 20 ans de diffusion.
            D&apos;où le HDD de 8 To. Et deux SSD de 2 To chacun pour les logiciels et les jeux : je
            suis large.
          </WhyThisPart>
        </Reveal>
      </div>
      <PageNav
        items={HARDWARE}
        current="stockage"
        hub="/composants"
        hubTitle="Tous les composants"
      />
    </div>
  );
}
