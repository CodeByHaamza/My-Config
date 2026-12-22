import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import HeroStage from '@/shared/three/HeroStage.jsx';
import { plateau, ramp } from '@/shared/three/math.js';

const SHOTS = [
  { at: 0, az: -36, el: 26, zoom: 0.8, shift: 0.17, lift: 0.05 },
  { at: 0.12, az: -30, el: 24, zoom: 0.9 },
  { at: 0.4, az: -52, el: 22, zoom: 1.08 },
  { at: 0.64, az: -18, el: 40, zoom: 1.35, y: -0.2 },
  { at: 0.84, az: -12, el: 8, zoom: 1.0 },
  { at: 1, az: -6, el: 4, zoom: 1.05 },
];

const SEGMENTS = 18;
const BOLTS = 14;
const a = new THREE.Vector3();
const b = new THREE.Vector3();
const side = new THREE.Vector3();
const up = new THREE.Vector3();

// Éclairs : chaque arc est un ruban brisé, retiré au hasard ~20 fois par
// seconde. En vue ouverte ils sautent entre les composants ; une fois refermée,
// l'alimentation les envoie par ses prises.
function Lightning({ progress, color }) {
  const mesh = useRef(null);
  const clock = useRef(0);
  const { geometry, material } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const verts = BOLTS * SEGMENTS * 6;
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts * 3), 3));
    return {
      geometry: g,
      material: new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(5),
        side: THREE.DoubleSide,
        toneMapped: false,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    };
  }, [color]);

  useFrame(({ clock: { elapsedTime }, camera }) => {
    const p = progress.get();
    const inside = plateau(p, 0.36, 0.46, 0.68, 0.76);
    const outside = ramp(p, 0.8, 0.88);
    const power = Math.max(inside, outside);
    mesh.current.visible = power > 0.02;
    if (!mesh.current.visible || elapsedTime - clock.current < 0.05) return;
    clock.current = elapsedTime;
    material.opacity = 0.5 + Math.random() * 0.5;
    const pos = geometry.attributes.position;
    let v = 0;
    for (let k = 0; k < BOLTS; k++) {
      const alive = Math.random() < power * 0.75;
      if (outside > inside) {
        a.set(-0.6 + (k / BOLTS) * 1.2, -0.25 + Math.random() * 0.5, 0.82);
        b.set(
          a.x * 2.4 + (Math.random() - 0.5),
          a.y + (Math.random() - 0.5) * 1.6,
          2.4 + Math.random(),
        );
      } else {
        a.set((Math.random() - 0.5) * 1.2, 0.35, (Math.random() - 0.5) * 1.1);
        b.set(
          (Math.random() - 0.5) * 1.3,
          0.35 + Math.random() * 0.35,
          (Math.random() - 0.5) * 1.2,
        );
      }
      const width = alive ? 0.006 + Math.random() * 0.008 : 0;
      let px = a.x;
      let py = a.y;
      let pz = a.z;
      const len = a.distanceTo(b);
      up.copy(camera.position).sub(a).normalize();
      side.copy(b).sub(a).cross(up).normalize().multiplyScalar(width);
      for (let s = 1; s <= SEGMENTS; s++) {
        const u = s / SEGMENTS;
        const j = Math.sin(Math.PI * u) * len * 0.09;
        const nx = a.x + (b.x - a.x) * u + (Math.random() - 0.5) * j;
        const ny = a.y + (b.y - a.y) * u + (Math.random() - 0.5) * j;
        const nz = a.z + (b.z - a.z) * u + (Math.random() - 0.5) * j;
        const quad = [
          [px - side.x, py - side.y, pz - side.z],
          [px + side.x, py + side.y, pz + side.z],
          [nx + side.x, ny + side.y, nz + side.z],
          [nx - side.x, ny - side.y, nz - side.z],
        ];
        for (const i of [0, 1, 2, 0, 2, 3]) pos.setXYZ(v++, ...quad[i]);
        [px, py, pz] = [nx, ny, nz];
      }
    }
    pos.needsUpdate = true;
  });

  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} />;
}

function Flash({ progress, color }) {
  const light = useRef(null);
  useFrame(() => {
    const p = progress.get();
    const power = Math.max(plateau(p, 0.36, 0.46, 0.68, 0.76), ramp(p, 0.8, 0.88));
    light.current.intensity = power * (Math.random() < 0.3 ? 26 : 9);
  });
  return <pointLight ref={light} color={color} position={[0, 0.8, 0.6]} distance={6} />;
}

export default function PsuStage(props) {
  const { progress, page } = props;
  return (
    <HeroStage
      {...props}
      model="psu_strix_1000p"
      shots={SHOTS}
      level={1.5}
      spin={() => ramp(progress.get(), 0.1, 0.4) * 1.6}
      bloom={1.2}
    >
      {() => (
        <>
          <Lightning progress={progress} color={page.accent2} />
          <Flash progress={progress} color={page.accent2} />
        </>
      )}
    </HeroStage>
  );
}
