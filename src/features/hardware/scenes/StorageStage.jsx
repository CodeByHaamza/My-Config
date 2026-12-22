import HeroStage from '@/shared/three/HeroStage.jsx';
import Packets from '@/shared/three/Packets.jsx';
import { plateau, ramp } from '@/shared/three/math.js';

const SHOTS = {
  ssd: [
    { at: 0, az: -28, el: 40, zoom: 0.84, shift: 0.16, lift: 0.06 },
    { at: 0.12, az: -24, el: 38, zoom: 0.92 },
    { at: 0.4, az: -40, el: 26, zoom: 1.25 },
    { at: 0.64, az: 22, el: 30, zoom: 1.4 },
    { at: 0.84, az: 4, el: 66, zoom: 1.05 },
    { at: 1, az: 0, el: 74, zoom: 1.0 },
  ],
  hdd: [
    { at: 0, az: -30, el: 40, zoom: 0.8, shift: 0.16, lift: 0.06 },
    { at: 0.12, az: -26, el: 38, zoom: 0.88 },
    { at: 0.38, az: -44, el: 22, zoom: 1.1 },
    { at: 0.6, az: 34, el: 34, zoom: 1.5 },
    { at: 0.76, az: 12, el: 52, zoom: 1.7 },
    { at: 1, az: 0, el: 62, zoom: 0.92 },
  ],
};

const SSD_LANES = [-0.26, -0.05].flatMap((x) =>
  [-0.05, 0, 0.05].map((z) => ({ from: [x, 0.115, z], to: [0.4, 0.115, z * 1.4], arc: 0.07 })),
);

export default function StorageStage(props) {
  const { progress, page, device } = props;
  const hdd = device === 'hdd';
  return (
    <HeroStage
      {...props}
      key={device}
      model={hdd ? 'hdd_ironwolf' : 'ssd_990_evo_plus'}
      label={hdd ? 'Disque dur Seagate IronWolf 8 To, ouvert' : 'SSD Samsung 990 EVO Plus, ouvert'}
      level={1.3}
      shots={SHOTS[hdd ? 'hdd' : 'ssd']}
      curve={(p) => plateau(p, 0.12, 0.36, 0.78, 0.92)}
      spin={() => 0.15 + ramp(progress.get(), 0.3, 0.55) * 1.6}
      animate={(nodes, { t }) => {
        // Le bras saute d'une piste à l'autre, comme pendant une vraie lecture.
        const arm = nodes.bras?.obj;
        if (!arm) return;
        const seek = ramp(progress.get(), 0.4, 0.52);
        const track = Math.sin(Math.floor(t * 3.2) * 12.9898) * 0.5 + 0.5;
        const goal = seek * (0.08 + track * 0.4);
        arm.rotation.y += (goal - arm.rotation.y) * 0.28;
      }}
    >
      {() =>
        !hdd && (
          <Packets
            lanes={SSD_LANES}
            colors={[page.accent, page.accent2]}
            count={22}
            size={0.007}
            stretch={4}
            speed={1.7}
            level={() => plateau(progress.get(), 0.4, 0.5, 0.78, 0.86)}
          />
        )
      }
    </HeroStage>
  );
}
