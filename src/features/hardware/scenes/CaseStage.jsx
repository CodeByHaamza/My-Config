import HeroStage from '@/shared/three/HeroStage.jsx';
import Packets from '@/shared/three/Packets.jsx';
import { plateau, ramp } from '@/shared/three/math.js';
import PcBuild from './PcBuild.jsx';

const SHOTS = [
  { at: 0, az: 36, el: 10, zoom: 0.8, shift: 0.18, lift: 0.02 },
  { at: 0.12, az: 34, el: 12, zoom: 0.9 },
  { at: 0.38, az: 44, el: 18, zoom: 1.0 },
  { at: 0.6, az: 10, el: 10, zoom: 1.35 },
  { at: 0.8, az: 14, el: 8, zoom: 1.05 },
  { at: 1, az: 28, el: 8, zoom: 0.98 },
];

// L'air entre par la façade, traverse la machine et sort par le haut et l'arrière.
const AIR = [-1.3, -0.7, -0.1, 0.5, 1.1, 1.6].flatMap((y) => [
  {
    points: [
      [4.2, y, 0.3],
      [2.2, y, 0.3],
      [0.4, y * 0.8 + 0.2, 0.5],
      [-1.6, 1.2, 0.3],
      [-4, 1.4, 0.2],
    ],
  },
  {
    points: [
      [4.2, y, 0.1],
      [2.2, y, 0.2],
      [0.8, y * 0.6 + 0.4, 0.4],
      [-0.2, 1.7, 0.4],
      [-0.4, 4, 0.4],
    ],
  },
]);

export default function CaseStage(props) {
  const { progress, page } = props;
  return (
    <HeroStage
      {...props}
      model="case_shadow_base"
      shots={SHOTS}
      level={1.7}
      curve={(p) => plateau(p, 0.12, 0.32, 0.7, 0.86)}
    >
      {() => (
        <>
          <PcBuild accent={page.accent2} assemble={() => ramp(progress.get(), 0.3, 0.66)} />
          <Packets
            lanes={AIR}
            colors={['#7fc4ff', '#ff8a6a']}
            count={9}
            size={0.013}
            stretch={12}
            speed={0.35}
            jitter={0.35}
            level={() => ramp(progress.get(), 0.86, 0.94)}
          />
        </>
      )}
    </HeroStage>
  );
}
