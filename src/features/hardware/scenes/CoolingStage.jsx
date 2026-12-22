import * as THREE from 'three';
import PumpScreen from './PumpScreen.jsx';
import HeroStage from '@/shared/three/HeroStage.jsx';
import Packets from '@/shared/three/Packets.jsx';
import { plateau, ramp } from '@/shared/three/math.js';

const SHOTS = [
  { at: 0, az: -30, el: 10, zoom: 0.86, shift: 0.15, lift: 0.04 },
  { at: 0.12, az: -24, el: 10, zoom: 0.94 },
  { at: 0.38, az: -46, el: 18, zoom: 1.05 },
  { at: 0.62, az: 48, el: 14, zoom: 1.15 },
  { at: 0.82, az: -6, el: 4, zoom: 1.9, y: -0.72, z: 1.2 },
  { at: 1, az: 6, el: 2, zoom: 2.1, y: -0.76, z: 1.2 },
];

const HOT = '#ff5a3d';
const COLD = '#3dcbff';

// Le liquide se voit à travers la gaine : des bandes de lumière glissent dans
// le sens du courant, chaudes à l'aller, froides au retour.
function flowMaterial(mat, color, direction) {
  if (mat.userData.flow) return mat.userData.flow;
  const flow = {
    uTime: { value: 0 },
    uLevel: { value: 0 },
    uFlow: { value: new THREE.Color(color) },
  };
  mat.userData.flow = flow;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, flow);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFlow;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFlow = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vFlow; uniform float uTime, uLevel; uniform vec3 uFlow;',
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        float path = vFlow.x * 2.2 + vFlow.y * 1.6 - vFlow.z * 1.2;
        float band = pow(.5 + .5 * sin(path * 9. ${direction > 0 ? '-' : '+'} uTime * 7.), 3.);
        totalEmissiveRadiance += uFlow * uLevel * (.28 + band * 2.2);`,
      );
  };
  mat.needsUpdate = true;
  return flow;
}

// Air soufflé à travers les trois ventilateurs.
const AIR = [-1.2, 0, 1.2].flatMap((x) =>
  [-0.35, 0, 0.35].map((dx) => ({ from: [x + dx, 0.75, 1.5], to: [x + dx * 1.3, 0.75, -1.9] })),
);

export default function CoolingStage(props) {
  const { progress, page } = props;
  return (
    <HeroStage
      {...props}
      model="aio_ryuo4"
      shots={SHOTS}
      spin={() => 0.8 + ramp(progress.get(), 0.4, 0.6) * 2}
      animate={(nodes, { t }) => {
        const level = ramp(progress.get(), 0.32, 0.5);
        for (const [name, color, dir] of [
          ['chaud', HOT, 1],
          ['froid', COLD, -1],
        ]) {
          const mat = nodes[`tuyau_${name}`]?.mats[`tuyau_${name}`];
          if (!mat) continue;
          const flow = flowMaterial(mat, color, dir);
          flow.uTime.value = t;
          flow.uLevel.value = level;
        }
      }}
    >
      {({ loaded }) => (
        <>
          <PumpScreen loaded={loaded} progress={progress} accent={page.accent} />
          <Packets
            lanes={AIR}
            colors={[page.accent]}
            count={12}
            size={0.012}
            stretch={9}
            speed={0.7}
            jitter={0.25}
            level={() => plateau(progress.get(), 0.46, 0.56, 0.7, 0.78) * 0.8}
          />
        </>
      )}
    </HeroStage>
  );
}
