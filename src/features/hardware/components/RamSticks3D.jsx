import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import Stage from '@/shared/three/Stage.jsx';
import Rig from '@/shared/three/Rig.jsx';
import ExplodedModel from '@/shared/three/ExplodedModel.jsx';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';

const SHOTS = [{ at: 0, az: -22, el: 20, zoom: 1 }];
const SEGMENTS = 12;
const tint = new THREE.Color();

// Les vraies barrettes, avec leurs 24 segments pilotés par le customiseur.
function paint(led, effect, color, seg, t) {
  const x = seg / SEGMENTS;
  let power = 1;
  if (effect === 'rainbow') tint.setHSL((t * 0.15 + x) % 1, 1, 0.52);
  else if (effect === 'wave') {
    tint.setHSL((t * 0.1 + x) % 1, 1, 0.52);
    power = 0.12 + 1.3 * Math.max(0, Math.cos((t * 0.8 - x) * Math.PI * 2)) ** 2;
  } else {
    tint.set(color);
    if (effect === 'breathing') power = 0.15 + 0.95 * (0.5 + 0.5 * Math.sin(t * 2));
  }
  led.emissive.copy(tint);
  led.emissiveIntensity = 3.2 * power;
}

export default function RamSticks3D({ effect = 'rainbow', color = '#ff4d94' }) {
  const still = usePrefersReducedMotion();
  const bounds = useRef(null);
  const progress = useMemo(() => ({ get: () => 0 }), []);

  return (
    <div data-testid="ram-sticks-3d" className="relative h-full w-full">
      <Stage
        accent={color}
        accent2={color}
        bloom={1.3}
        label="Les deux barrettes Trident Z5 Neo RGB avec l'éclairage choisi"
      >
        <Rig shots={SHOTS} progress={progress} bounds={bounds} still={still} />
        <ExplodedModel
          name="ram_trident_z5"
          onReady={(model) => {
            bounds.current = model.bounds;
          }}
          animate={(nodes, { t }) => {
            for (const node of Object.values(nodes)) {
              if (node.data.led) {
                paint(node.mats.led, effect, color, node.data.seg, still ? 0.4 : t);
              }
            }
          }}
        />
      </Stage>
    </div>
  );
}
