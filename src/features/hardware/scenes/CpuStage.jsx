import HeroStage from '@/shared/three/HeroStage.jsx';
import Packets from '@/shared/three/Packets.jsx';
import { plateau, ramp } from '@/shared/three/math.js';

const SHOTS = [
  { at: 0, az: -32, el: 42, zoom: 0.82, shift: 0.17, lift: 0.05 },
  { at: 0.12, az: -28, el: 40, zoom: 0.9 },
  { at: 0.36, az: -42, el: 24, zoom: 1.12 },
  { at: 0.52, az: -14, el: 62, zoom: 2.7, x: -0.05, y: -0.02 },
  { at: 0.72, az: 26, el: 58, zoom: 2.9, x: -0.05, y: -0.02 },
  { at: 0.88, az: 20, el: 44, zoom: 0.95 },
  { at: 1, az: 34, el: 36, zoom: 1.0 },
];

// Positions (en dm) des deux blocs de cœurs, du cache et de la puce centrale.
const CACHE = [-0.055, 0.06, -0.055];
const LANES = [
  { from: CACHE, to: [-0.085, 0.14, -0.08] },
  { from: CACHE, to: [-0.045, 0.14, -0.05] },
  { from: CACHE, to: [-0.025, 0.14, -0.035] },
  { from: [0.065, 0.07, 0], to: CACHE },
  { from: [0.065, 0.07, 0.02], to: [-0.055, 0.14, 0.055] },
];

export default function CpuStage(props) {
  const { progress, page } = props;
  return (
    <HeroStage
      {...props}
      model="cpu_9950x3d"
      shots={SHOTS}
      curve={(p) => plateau(p, 0.12, 0.34, 0.76, 0.9)}
      bloom={1.1}
      level={0.8}
      animate={(nodes, { t }) => {
        const p = progress.get();
        const wake = ramp(p, 0.42, 0.62);
        // Capot et soudure s'écartent pour laisser descendre la caméra.
        const aside = plateau(p, 0.36, 0.46, 0.74, 0.84);
        nodes.capot.obj.position.x += aside * 0.75;
        nodes.capot.obj.rotation.z = aside * -0.5;
        nodes.soudure.obj.position.x += aside * 0.75;
        for (const node of Object.values(nodes)) {
          const { core } = node.data;
          if (core !== undefined) {
            // Les 16 cœurs démarrent l'un après l'autre, puis se partagent le travail.
            const on = ramp(wake * 17 - core, 0, 1);
            const load = 0.55 + 0.45 * Math.sin(t * (3 + (core % 5)) + core * 1.7);
            node.mats.coeur.emissive.set(page.accent);
            node.mats.coeur.emissiveIntensity = on * (0.5 + load * 3.2);
          }
        }
        const cache = nodes.vcache?.mats.vcache;
        if (cache) {
          cache.emissive.set(page.accent2);
          cache.emissiveIntensity = ramp(p, 0.36, 0.5) * (1.6 + Math.sin(t * 5) * 0.4);
        }
      }}
    >
      {() => (
        <Packets
          lanes={LANES}
          color={page.accent2}
          size={0.0035}
          count={26}
          speed={0.9}
          level={() => plateau(progress.get(), 0.5, 0.58, 0.74, 0.8)}
        />
      )}
    </HeroStage>
  );
}
