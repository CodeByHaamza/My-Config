import * as THREE from 'three';
import HeroStage from '@/shared/three/HeroStage.jsx';
import Packets from '@/shared/three/Packets.jsx';
import { plateau, ramp } from '@/shared/three/math.js';

const SHOTS = [
  { at: 0, az: -30, el: 16, zoom: 0.84, shift: 0.16, lift: 0.05 },
  { at: 0.12, az: -26, el: 16, zoom: 0.92 },
  { at: 0.38, az: -50, el: 26, zoom: 1.12 },
  { at: 0.6, az: -78, el: 14, zoom: 1.2 },
  { at: 0.82, az: -16, el: 24, zoom: 1.5, y: 0.12 },
  { at: 1, az: 12, el: 34, zoom: 1.65, y: 0.16 },
];

const LANES = Array.from({ length: 16 }, (_, i) => {
  const x = -0.6 + (i % 8) * 0.17;
  const z = i < 8 ? 0.075 : -0.075;
  return { from: [x, -0.18, z], to: [x + (i % 2 ? 0.05 : -0.05), -1.1, z * 5] };
});
const tint = new THREE.Color();
const white = new THREE.Color('#ffffff');

export default function RamStage(props) {
  const { progress, page } = props;
  return (
    <HeroStage
      {...props}
      model="ram_trident_z5"
      shots={SHOTS}
      bloom={1.3}
      animate={(nodes, { t }) => {
        // Une vague de couleur traverse les 24 segments, d'une barrette à l'autre.
        const party = ramp(progress.get(), 0.7, 0.86);
        for (const node of Object.values(nodes)) {
          if (!node.data.led) continue;
          const x = node.data.seg / 12 + node.data.stick * 0.35;
          const wave = Math.max(0, Math.sin((t * 0.55 - x) * Math.PI * 2)) ** 3;
          tint.setHSL((t * 0.09 + x * 0.55) % 1, 1, 0.55);
          node.mats.led.emissive
            .set(page.accent)
            .lerp(tint, 0.25 + party * 0.75)
            .lerp(white, wave * 0.35);
          node.mats.led.emissiveIntensity = 1.5 + wave * (2.5 + party * 3.5);
        }
      }}
    >
      {() => (
        <Packets
          lanes={LANES}
          colors={[page.accent, page.accent2]}
          count={14}
          size={0.011}
          stretch={5}
          speed={1.1}
          level={() => plateau(progress.get(), 0.7, 0.8, 1.1, 1.2)}
        />
      )}
    </HeroStage>
  );
}
