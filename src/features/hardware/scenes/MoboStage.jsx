import HeroStage from '@/shared/three/HeroStage.jsx';
import Packets from '@/shared/three/Packets.jsx';
import { plateau, ramp } from '@/shared/three/math.js';
import PcBuild, { ON_BOARD } from './PcBuild.jsx';

const SHOTS = [
  { at: 0, az: -30, el: 10, zoom: 0.78, shift: 0.2, lift: 0.02 },
  { at: 0.12, az: -30, el: 12, zoom: 0.88 },
  { at: 0.34, az: -52, el: 16, zoom: 1.0 },
  { at: 0.56, az: -20, el: 14, zoom: 0.82, z: 0.3 },
  { at: 0.8, az: 34, el: 20, zoom: 0.86, z: 0.4 },
  { at: 1, az: 6, el: 8, zoom: 0.92, z: 0.4 },
];

// Ce qui se parle sur la carte : processeur, mémoire, SSD, carte graphique.
const LANES = [
  { from: [-0.16, 0.76, 0.4], to: [0.72, 0.72, 0.5], arc: 0.25 },
  { from: [0.72, 0.4, 0.5], to: [-0.16, 0.7, 0.4], arc: -0.2 },
  { from: [-0.16, 0.6, 0.4], to: [-0.2, 0.14, 0.15], arc: 0 },
  { from: [-0.3, 0.6, 0.4], to: [-0.4, -0.12, 0.5], arc: 0.1 },
  { from: [0.4, -0.12, 0.5], to: [0, 0.6, 0.4], arc: 0.3 },
];

export default function MoboStage(props) {
  const { progress, page } = props;
  return (
    <HeroStage
      {...props}
      model="mobo_b850_aorus"
      shots={SHOTS}
      level={1.6}
      curve={(p) => plateau(p, 0.12, 0.32, 0.4, 0.5)}
    >
      {() => (
        <>
          <PcBuild
            parts={ON_BOARD}
            hoses={false}
            accent={page.accent}
            assemble={() => ramp(progress.get(), 0.42, 0.84)}
          />
          <Packets
            lanes={LANES}
            colors={[page.accent, page.accent2]}
            count={16}
            size={0.014}
            stretch={5}
            speed={0.8}
            level={() => ramp(progress.get(), 0.84, 0.92)}
          />
        </>
      )}
    </HeroStage>
  );
}
